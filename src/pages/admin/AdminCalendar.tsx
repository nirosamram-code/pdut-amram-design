import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { he } from "date-fns/locale";
import { ChevronRight, ChevronLeft, CalendarDays, Clock, User, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppointments, type Booking } from "@/hooks/useAppointments";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
    confirmed: "bg-emerald-500",
    pending: "bg-amber-500",
    cancelled: "bg-red-400",
};

const statusLabels: Record<string, string> = {
    confirmed: "מאושר",
    pending: "ממתין",
    cancelled: "בוטל",
};

const hebrewDayHeaders = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];

const AdminCalendar = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);
    const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    const dateRange = {
        dateFrom: format(monthStart, "yyyy-MM-dd"),
        dateTo: format(monthEnd, "yyyy-MM-dd"),
    };

    const { data: appointments = [] } = useAppointments(dateRange);

    const appointmentsByDate = useMemo(() => {
        const map: Record<string, Booking[]> = {};
        appointments.forEach((appt) => {
            if (!map[appt.booking_date]) map[appt.booking_date] = [];
            map[appt.booking_date].push(appt);
        });
        return map;
    }, [appointments]);

    const selectedDateStr = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";
    const dayAppointments = selectedDateStr ? (appointmentsByDate[selectedDateStr] || []) : [];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">יומן</h1>
                <p className="text-muted-foreground mt-1">תצוגה חודשית של כל התורים</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <Card className="lg:col-span-2 bg-card/60 backdrop-blur-sm border-border/30 shadow-soft rounded-2xl">
                    <CardContent className="p-4 md:p-6">
                        {/* Month Navigation */}
                        <div className="flex items-center justify-between mb-6">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                                className="rounded-xl"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                            <h2 className="text-lg font-semibold text-foreground">
                                {format(currentMonth, "MMMM yyyy", { locale: he })}
                            </h2>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                                className="rounded-xl"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </Button>
                        </div>

                        {/* Day Headers */}
                        <div className="grid grid-cols-7 mb-2">
                            {hebrewDayHeaders.map((day) => (
                                <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {calendarDays.map((day) => {
                                const dateStr = format(day, "yyyy-MM-dd");
                                const dayAppts = appointmentsByDate[dateStr] || [];
                                const isCurrentMonth = isSameMonth(day, currentMonth);
                                const isSelected = selectedDate && isSameDay(day, selectedDate);
                                const isToday = isSameDay(day, new Date());
                                const confirmedCount = dayAppts.length;

                                return (
                                    <button
                                        key={dateStr}
                                        onClick={() => setSelectedDate(day)}
                                        className={cn(
                                            "relative aspect-square p-1 rounded-xl flex flex-col items-center justify-center transition-all duration-200",
                                            isCurrentMonth ? "text-foreground" : "text-muted-foreground/40",
                                            isSelected && "bg-gradient-gold text-white shadow-md",
                                            !isSelected && isToday && "bg-gold/10 ring-1 ring-gold/30",
                                            !isSelected && !isToday && "hover:bg-muted/50"
                                        )}
                                    >
                                        <span className={cn("text-sm font-medium", isSelected && "text-white")}>
                                            {format(day, "d")}
                                        </span>
                                        {confirmedCount > 0 && (
                                            <div className="flex gap-0.5 mt-0.5">
                                                {Array.from({ length: Math.min(confirmedCount, 3) }).map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className={cn(
                                                            "w-1 h-1 rounded-full",
                                                            isSelected ? "bg-white/80" : "bg-gold"
                                                        )}
                                                    />
                                                ))}
                                                {confirmedCount > 3 && (
                                                    <span className={cn("text-[8px]", isSelected ? "text-white/80" : "text-gold")}>+</span>
                                                )}
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Day Detail Panel */}
                <Card className="bg-card/60 backdrop-blur-sm border-border/30 shadow-soft rounded-2xl">
                    <CardContent className="p-5">
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                            {selectedDate
                                ? format(selectedDate, "EEEE, d בMMMM", { locale: he })
                                : "בחר/י תאריך"}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-4">
                            {dayAppointments.length} תורים
                        </p>

                        {dayAppointments.length === 0 ? (
                            <div className="text-center py-12">
                                <CalendarDays className="w-10 h-10 text-muted-foreground/20 mx-auto mb-2" />
                                <p className="text-sm text-muted-foreground">אין תורים ביום זה</p>
                            </div>
                        ) : (
                            <div className="space-y-2.5 max-h-[calc(100vh-350px)] overflow-y-auto">
                                {dayAppointments
                                    .sort((a, b) => a.booking_time.localeCompare(b.booking_time))
                                    .map((appt) => {
                                        return (
                                            <motion.div
                                                key={appt.id}
                                                initial={{ opacity: 0, x: 10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="p-3 rounded-xl border transition-colors bg-muted/40 border-border/30 hover:bg-muted/60"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="w-3.5 h-3.5 text-gold" />
                                                        <span className="font-bold text-sm text-foreground">{appt.booking_time}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-sm text-foreground">
                                                    <User className="w-3 h-3 text-muted-foreground" />
                                                    {appt.client_name}
                                                </div>
                                                <p className="text-xs text-muted-foreground mt-1 mr-4.5">{appt.service_type}</p>
                                                {appt.phone && (
                                                    <a
                                                        href={`tel:${appt.phone}`}
                                                        className="flex items-center gap-1 text-xs text-gold mt-1.5 mr-4.5 hover:underline"
                                                    >
                                                        <Phone className="w-3 h-3" />
                                                        {appt.phone}
                                                    </a>
                                                )}
                                            </motion.div>
                                        );
                                    })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
};

export default AdminCalendar;
