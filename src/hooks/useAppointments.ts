import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export type Booking = Tables<"bookings">;
export type BookingInsert = TablesInsert<"bookings">;
export type BookingUpdate = TablesUpdate<"bookings">;

export const useAppointments = (filters?: {
    date?: string;
    dateFrom?: string;
    dateTo?: string;
}) => {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ["appointments", filters],
        queryFn: async () => {
            let q = supabase
                .from("bookings")
                .select("*")
                .order("booking_date", { ascending: true })
                .order("booking_time", { ascending: true });

            if (filters?.date) {
                q = q.eq("booking_date", filters.date);
            }
            if (filters?.dateFrom) {
                q = q.gte("booking_date", filters.dateFrom);
            }
            if (filters?.dateTo) {
                q = q.lte("booking_date", filters.dateTo);
            }

            const { data, error } = await q;
            if (error) throw error;
            return data as Booking[];
        },
    });

    // Real-time subscription
    useEffect(() => {
        const channel = supabase
            .channel("bookings-changes")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "bookings" },
                () => {
                    queryClient.invalidateQueries({ queryKey: ["appointments"] });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    return query;
};

export const useTodayAppointments = () => {
    const today = new Date().toISOString().split("T")[0];
    return useAppointments({ date: today });
};

export const useWeekAppointments = () => {
    const today = new Date();
    const endOfWeek = new Date(today);
    endOfWeek.setDate(today.getDate() + 7);
    return useAppointments({
        dateFrom: today.toISOString().split("T")[0],
        dateTo: endOfWeek.toISOString().split("T")[0],
    });
};

export const useCreateAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (booking: BookingInsert) => {
            const { data, error } = await supabase
                .from("bookings")
                .insert(booking)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["appointments"] });
        },
    });
};

export const useUpdateAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, ...updates }: BookingUpdate & { id: string }) => {
            const { data, error } = await supabase
                .from("bookings")
                .update(updates)
                .eq("id", id)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["appointments"] });
        },
    });
};

export const useDeleteAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from("bookings")
                .delete()
                .eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["appointments"] });
        },
    });
};
