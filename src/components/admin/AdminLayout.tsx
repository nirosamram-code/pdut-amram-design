import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    Clock,
    LogOut,
    Menu,
    X,
    Sparkles,
    ChevronLeft,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
    { to: "/admin", icon: LayoutDashboard, label: "דשבורד", end: true },
    { to: "/admin/calendar", icon: CalendarDays, label: "יומן", end: false },
    { to: "/admin/appointments", icon: ClipboardList, label: "תורים", end: false },
    { to: "/admin/availability", icon: Clock, label: "זמינות", end: false },
];

export const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { signOut, user } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate("/admin/login");
    };

    return (
        <div dir="rtl" className="min-h-screen bg-background">
            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-card/80 backdrop-blur-xl border-b border-border/50 flex items-center justify-between px-4">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 rounded-xl hover:bg-muted transition-colors"
                >
                    <Menu className="w-5 h-5 text-foreground" />
                </button>
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-gold" />
                    <span className="font-semibold text-foreground">ניהול תורים</span>
                </div>
                <div className="w-9" /> {/* Spacer */}
            </header>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <AnimatePresence>
                {(sidebarOpen || true) && (
                    <motion.aside
                        className={cn(
                            "fixed top-0 right-0 z-50 h-full w-72 bg-card/95 backdrop-blur-xl border-l border-border/50 shadow-elevated flex flex-col transition-transform duration-300 ease-out",
                            "lg:translate-x-0",
                            sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
                        )}
                    >
                        {/* Sidebar Header */}
                        <div className="h-16 flex items-center justify-between px-5 border-b border-border/30">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-gradient-gold flex items-center justify-center shadow-md">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-foreground text-sm">פדות עמרם</h2>
                                    <p className="text-[11px] text-muted-foreground">ניהול תורים</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSidebarOpen(false)}
                                className="lg:hidden p-1.5 rounded-lg hover:bg-muted transition-colors"
                            >
                                <X className="w-4 h-4 text-muted-foreground" />
                            </button>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    end={item.end}
                                    onClick={() => setSidebarOpen(false)}
                                    className={({ isActive }) =>
                                        cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                                            isActive
                                                ? "bg-gradient-gold text-white shadow-md"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                                        )
                                    }
                                >
                                    <item.icon className="w-[18px] h-[18px]" />
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>

                        {/* Back to site + Logout */}
                        <div className="p-3 border-t border-border/30 space-y-1">
                            <NavLink
                                to="/"
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
                            >
                                <ChevronLeft className="w-[18px] h-[18px]" />
                                חזרה לאתר
                            </NavLink>
                            <button
                                onClick={handleSignOut}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive/80 hover:text-destructive hover:bg-destructive/5 transition-all"
                            >
                                <LogOut className="w-[18px] h-[18px]" />
                                התנתקות
                            </button>
                            {user?.email && (
                                <p className="px-4 py-2 text-[11px] text-muted-foreground truncate">
                                    {user.email}
                                </p>
                            )}
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="lg:mr-72 min-h-screen pt-16 lg:pt-0">
                <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
