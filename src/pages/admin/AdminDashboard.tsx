import { motion } from "framer-motion";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import {
    CalendarDays,
    Users,
    Clock,
    TrendingUp,
    Plus,
    ChevronLeft,
    Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
    useTodayAppointments,
    useWeekAppointments,
    useAppointments,
} from "@/hooks/useAppointments";

const hebrewDayNames = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

const statusLabels: Record<string, { label: string; color: string }> = {
    confirmed: { label: "מאושר", color: "bg-emerald-100 text-emerald-700" },
    pending: { label: "ממתין", color: "bg-amber-100 text-amber-700" },
    cancelled: { label: "בוטל", color: "bg-red-100 text-red-700" },
};

const AdminDashboard = () => {
    const navigate = useNavigate();
    const today = new Date();
    const { data: todayAppts = [] } = useTodayAppointments();
    const { data: weekAppts = [] } = useWeekAppointments();
    const { data: allAppts = [] } = useAppointments();

    const totalActive = allAppts.length;
    const pendingCount = 0;

    const stats = [
        {
            label: "תורים היום",
            value: todayAppts.length,
            icon: CalendarDays,
            color: "from-emerald-400 to-emerald-600",
        },
        {
            label: "השבוע הקרוב",
            value: weekAppts.length,
            icon: TrendingUp,
            color: "from-blue-400 to-blue-600",
        },
        {
            label: "ממתינים",
            value: pendingCount,
            icon: Clock,
            color: "from-amber-400 to-amber-600",
        },
        {
            label: "סה\"כ פעילים",
            value: totalActive,
            icon: Users,
            color: "from-purple-400 to-purple-600",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                        שלום 👋
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        {format(today, "EEEE, d בMMMM yyyy", { locale: he })}
                    </p>
                </div>
                <Button
                    onClick={() => navigate("/admin/appointments")}
                    className="bg-gradient-gold text-white shadow-md hover:opacity-90 rounded-xl gap-2"
                >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">תור חדש</span>
                </Button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                {stats.map((stat) => (
                    <Card
                        key={stat.label}
                        className="bg-card/60 backdrop-blur-sm border-border/30 shadow-soft rounded-2xl overflow-hidden"
                    >
                        <CardContent className="p-4 md:p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-sm`}>
                                    <stat.icon className="w-4 h-4 text-white" />
                                </div>
                            </div>
                            <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </motion.div>

            {/* Today's Appointments */}
            <motion.div variants={itemVariants}>
                <Card className="bg-card/60 backdrop-blur-sm border-border/30 shadow-soft rounded-2xl">
                    <CardContent className="p-5 md:p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-semibold text-foreground">התורים של היום</h2>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate("/admin/appointments")}
                                className="text-gold hover:text-gold/80 gap-1"
                            >
                                הכל
                                <ChevronLeft className="w-3 h-3" />
                            </Button>
                        </div>

                        {todayAppts.length === 0 ? (
                            <div className="text-center py-10">
                                <CalendarDays className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                                <p className="text-muted-foreground text-sm">אין תורים היום</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {todayAppts.map((appt) => {
                                    return (
                                        <motion.div
                                            key={appt.id}
                                            whileHover={{ scale: 1.01 }}
                                            className="flex items-center gap-4 p-3 md:p-4 rounded-xl bg-muted/40 hover:bg-muted/60 transition-colors"
                                        >
                                            {/* Time */}
                                            <div className="text-center min-w-[52px]">
                                                <div className="text-lg font-bold text-foreground">{appt.booking_time}</div>
                                            </div>

                                            {/* Divider */}
                                            <div className="w-px h-10 bg-border/50" />

                                            {/* Details */}
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-foreground truncate">{appt.client_name}</p>
                                                <p className="text-xs text-muted-foreground truncate">{appt.service_type}</p>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex items-center gap-2">
                                                {appt.phone && (
                                                    <a
                                                        href={`tel:${appt.phone}`}
                                                        className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                                                    >
                                                        <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                                                    </a>
                                                )}
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
                <Card
                    onClick={() => navigate("/admin/calendar")}
                    className="bg-card/60 backdrop-blur-sm border-border/30 shadow-soft rounded-2xl cursor-pointer hover:shadow-card transition-shadow"
                >
                    <CardContent className="p-5 text-center">
                        <CalendarDays className="w-8 h-8 text-gold mx-auto mb-2" />
                        <p className="text-sm font-medium text-foreground">צפייה ביומן</p>
                    </CardContent>
                </Card>
                <Card
                    onClick={() => navigate("/admin/availability")}
                    className="bg-card/60 backdrop-blur-sm border-border/30 shadow-soft rounded-2xl cursor-pointer hover:shadow-card transition-shadow"
                >
                    <CardContent className="p-5 text-center">
                        <Clock className="w-8 h-8 text-gold mx-auto mb-2" />
                        <p className="text-sm font-medium text-foreground">ניהול זמינות</p>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
};

export default AdminDashboard;
