import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";
import { format } from "date-fns";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export type WorkingHours = Tables<"working_hours">;
export type BlockedSlot = Tables<"blocked_slots">;
export type BlockedSlotInsert = TablesInsert<"blocked_slots">;

// ============ Working Hours ============

export const useWorkingHours = () => {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ["working_hours"],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("working_hours")
                .select("*")
                .order("day_of_week", { ascending: true });
            if (error) throw error;
            return data as WorkingHours[];
        },
    });

    useEffect(() => {
        const channel = supabase
            .channel("working-hours-changes")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "working_hours" },
                () => {
                    queryClient.invalidateQueries({ queryKey: ["working_hours"] });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    return query;
};

export const useUpdateWorkingHours = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, ...updates }: TablesUpdate<"working_hours"> & { id: string }) => {
            const { data, error } = await supabase
                .from("working_hours")
                .update(updates)
                .eq("id", id)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["working_hours"] });
        },
    });
};

// ============ Blocked Slots ============

export const useBlockedSlots = (dateFrom?: string, dateTo?: string) => {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ["blocked_slots", dateFrom, dateTo],
        queryFn: async () => {
            let q = supabase
                .from("blocked_slots")
                .select("*")
                .order("block_date", { ascending: true });

            if (dateFrom) q = q.gte("block_date", dateFrom);
            if (dateTo) q = q.lte("block_date", dateTo);

            const { data, error } = await q;
            if (error) throw error;
            return data as BlockedSlot[];
        },
    });

    useEffect(() => {
        const channel = supabase
            .channel("blocked-slots-changes")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "blocked_slots" },
                () => {
                    queryClient.invalidateQueries({ queryKey: ["blocked_slots"] });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    return query;
};

export const useCreateBlockedSlot = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (slot: BlockedSlotInsert) => {
            const { data, error } = await supabase
                .from("blocked_slots")
                .insert(slot)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blocked_slots"] });
        },
    });
};

export const useDeleteBlockedSlot = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from("blocked_slots")
                .delete()
                .eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blocked_slots"] });
        },
    });
};

// ============ Available Slots Calculator ============

/**
 * Generate time slots between start and end time at given interval (minutes).
 */
const generateTimeSlots = (startTime: string, endTime: string, intervalMinutes: number = 40): string[] => {
    const slots: string[] = [];
    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);

    let current = startH * 60 + startM;
    const end = endH * 60 + endM;

    while (current < end) {
        const h = Math.floor(current / 60);
        const m = current % 60;
        slots.push(`${h}:${m.toString().padStart(2, "0")}`);
        current += intervalMinutes;
    }

    return slots;
};

/**
 * Check if a time slot falls within a blocked range.
 */
const isTimeBlocked = (time: string, blockedSlots: BlockedSlot[]): boolean => {
    const [h, m] = time.split(":").map(Number);
    const timeMinutes = h * 60 + m;

    return blockedSlots.some((block) => {
        if (block.is_full_day) return true;
        const [bsh, bsm] = block.start_time.split(":").map(Number);
        const [beh, bem] = block.end_time.split(":").map(Number);
        const blockStart = bsh * 60 + bsm;
        const blockEnd = beh * 60 + bem;
        return timeMinutes >= blockStart && timeMinutes < blockEnd;
    });
};

export const useAvailableSlots = (date: Date | undefined) => {
    const formattedDate = date ? format(date, "yyyy-MM-dd") : undefined;
    const dayOfWeek = date ? date.getDay() : undefined;

    const { data: workingHours } = useWorkingHours();
    const { data: blockedSlots } = useBlockedSlots(formattedDate, formattedDate);

    const bookedTimesQuery = useQuery({
        queryKey: ["booked_times", formattedDate],
        queryFn: async () => {
            if (!formattedDate) return [];
            const { data, error } = await supabase
                .from("bookings")
                .select("booking_time")
                .eq("booking_date", formattedDate)
                .eq("status", "confirmed");
            if (error) throw error;
            return data?.map((b) => b.booking_time) || [];
        },
        enabled: !!formattedDate,
    });

    // Subscribe to real-time booking changes for this date
    const queryClient = useQueryClient();
    useEffect(() => {
        if (!formattedDate) return;
        const channel = supabase
            .channel(`booked-times-${formattedDate}`)
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "bookings",
                    filter: `booking_date=eq.${formattedDate}`,
                },
                () => {
                    queryClient.invalidateQueries({ queryKey: ["booked_times", formattedDate] });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [formattedDate, queryClient]);

    // Compute available slots
    if (!date || dayOfWeek === undefined || !workingHours) {
        return { availableSlots: [], isLoading: true };
    }

    const todayHours = workingHours.find((wh) => wh.day_of_week === dayOfWeek);

    if (!todayHours || !todayHours.is_active) {
        return { availableSlots: [], isLoading: false };
    }

    const allSlots = generateTimeSlots(todayHours.start_time, todayHours.end_time);
    const bookedTimes = bookedTimesQuery.data || [];
    const dateBlockedSlots = (blockedSlots || []).filter(
        (bs) => bs.block_date === formattedDate
    );

    const availableSlots = allSlots.filter(
        (slot) =>
            !bookedTimes.includes(slot) && !isTimeBlocked(slot, dateBlockedSlots)
    );

    return {
        availableSlots,
        allSlots,
        bookedTimes,
        isLoading: bookedTimesQuery.isLoading,
    };
};

/**
 * Check if a specific date is entirely blocked (full day block or no working hours).
 */
export const useIsDateBlocked = () => {
    const { data: workingHours } = useWorkingHours();
    const { data: blockedSlots } = useBlockedSlots();

    return (date: Date): boolean => {
        if (!workingHours) return false;

        const dayOfWeek = date.getDay();
        const todayHours = workingHours.find((wh) => wh.day_of_week === dayOfWeek);

        if (!todayHours || !todayHours.is_active) return true;

        const formattedDate = format(date, "yyyy-MM-dd");
        const fullDayBlocks = (blockedSlots || []).filter(
            (bs) => bs.block_date === formattedDate && bs.is_full_day
        );

        return fullDayBlocks.length > 0;
    };
};
