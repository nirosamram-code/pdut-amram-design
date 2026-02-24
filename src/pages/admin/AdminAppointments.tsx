import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Search,
    Filter,
    Phone,
    Mail,
    X,
    Loader2,
    Edit3,
    Trash2,
    CalendarDays,
    Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
    useAppointments,
    useCreateAppointment,
    useUpdateAppointment,
    useDeleteAppointment,
    type Booking,
    type BookingInsert,
} from "@/hooks/useAppointments";
import { cn } from "@/lib/utils";

const treatmentOptions = [
    "עיצוב גבות",
    "שפם",
    "הורדת שיער פנים",
    "עורף",
    "עיצוב גבות ושפם",
    "טיפול כולל גבות + שפם + פנים + עורף",
    "לא צוין",
];

const AdminAppointments = () => {
    const [search, setSearch] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingAppointment, setEditingAppointment] = useState<Booking | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const { toast } = useToast();

    const { data: appointments = [], isLoading } = useAppointments();
    const createMutation = useCreateAppointment();
    const updateMutation = useUpdateAppointment();
    const deleteMutation = useDeleteAppointment();

    // Form state
    const [formData, setFormData] = useState({
        client_name: "",
        phone: "",
        email: "",
        service_type: "",
        appointment_date: "",
        appointment_time: "",
        notes: "",
    });

    const resetForm = () => {
        setFormData({
            client_name: "",
            phone: "",
            email: "",
            service_type: "",
            appointment_date: "",
            appointment_time: "",
            notes: "",
        });
    };

    const openAddModal = () => {
        resetForm();
        setShowAddModal(true);
    };

    const openEditModal = (appt: Booking) => {
        setFormData({
            client_name: appt.client_name,
            phone: appt.phone,
            email: "",
            service_type: appt.service_type,
            appointment_date: appt.booking_date,
            appointment_time: appt.booking_time,
            notes: appt.notes || "",
        });
        setEditingAppointment(appt);
    };

    const handleAdd = async () => {
        if (!formData.client_name || !formData.phone || !formData.appointment_date || !formData.appointment_time) {
            toast({ title: "שגיאה", description: "נא למלא את כל השדות החובה", variant: "destructive" });
            return;
        }
        try {
            await createMutation.mutateAsync({
                client_name: formData.client_name,
                phone: formData.phone,
                booking_date: formData.appointment_date,
                booking_time: formData.appointment_time,
                appointment_date: `${formData.appointment_date} ${formData.appointment_time}`,
                service_type: formData.service_type || "לא צוין",
                notes: formData.notes || null,
            });
            toast({ title: "תור נוסף בהצלחה ✓" });
            setShowAddModal(false);
            resetForm();
        } catch (e: any) {
            toast({ title: "שגיאה", description: e?.message?.includes("23505") ? "השעה כבר תפוסה" : "שגיאה בהוספת תור", variant: "destructive" });
        }
    };

    const handleEdit = async () => {
        if (!editingAppointment) return;
        try {
            await updateMutation.mutateAsync({
                id: editingAppointment.id,
                client_name: formData.client_name,
                phone: formData.phone,
                booking_date: formData.appointment_date,
                booking_time: formData.appointment_time,
                appointment_date: `${formData.appointment_date} ${formData.appointment_time}`,
                service_type: formData.service_type,
                notes: formData.notes || null,
            });
            toast({ title: "התור עודכן בהצלחה ✓" });
            setEditingAppointment(null);
            resetForm();
        } catch (e: any) {
            toast({ title: "שגיאה", description: "שגיאה בעדכון התור", variant: "destructive" });
        }
    };

    const handleDelete = async () => {
        if (!deletingId) return;
        try {
            await deleteMutation.mutateAsync(deletingId);
            toast({ title: "התור נמחק" });
            setDeletingId(null);
        } catch {
            toast({ title: "שגיאה", description: "לא ניתן למחוק את התור", variant: "destructive" });
        }
    };

    // Helper to parse date and time from appointment_date
    const parseAppointment = (apptDate: string) => {
        const parts = apptDate.split(" ");
        return { date: parts[0] || "", time: parts.length > 1 ? parts[1] : "" };
    };

    const filtered = appointments.filter((a) =>
        a.client_name.toLowerCase().includes(search.toLowerCase()) ||
        a.phone.includes(search) ||
        a.service_type.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground">ניהול תורים</h1>
                    <p className="text-muted-foreground mt-1">{filtered.length} תורים</p>
                </div>
                <Button
                    onClick={openAddModal}
                    className="bg-gradient-gold text-white shadow-md hover:opacity-90 rounded-xl gap-2"
                >
                    <Plus className="w-4 h-4" />
                    תור חדש
                </Button>
            </div>

            {/* Search */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/30 rounded-2xl">
                <CardContent className="p-4">
                    <div className="relative flex-1">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="חיפוש לפי שם, טלפון..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pr-10 rounded-xl h-10"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Appointments List */}
            {isLoading ? (
                <div className="text-center py-16">
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                </div>
            ) : filtered.length === 0 ? (
                <Card className="bg-card/60 backdrop-blur-sm border-border/30 rounded-2xl">
                    <CardContent className="p-12 text-center">
                        <CalendarDays className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
                        <p className="text-muted-foreground">לא נמצאו תורים</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-2.5">
                    <AnimatePresence>
                        {filtered.map((appt) => {
                            const { date, time } = parseAppointment(appt.appointment_date);
                            return (
                                <motion.div
                                    key={appt.id}
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <Card className="bg-card/60 backdrop-blur-sm border-border/30 rounded-2xl overflow-hidden transition-all hover:shadow-card">
                                        <CardContent className="p-4 md:p-5">
                                            <div className="flex items-start justify-between gap-3">
                                                {/* Left: Info */}
                                                <div className="flex-1 min-w-0 space-y-2">
                                                    <h3 className="font-semibold text-foreground">{appt.client_name}</h3>
                                                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                                                        <span className="flex items-center gap-1">
                                                            <CalendarDays className="w-3.5 h-3.5" />
                                                            {date}
                                                        </span>
                                                        {time && (
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="w-3.5 h-3.5" />
                                                                {time}
                                                            </span>
                                                        )}
                                                        {appt.phone && (
                                                            <a href={`tel:${appt.phone}`} className="flex items-center gap-1 hover:text-gold transition-colors">
                                                                <Phone className="w-3.5 h-3.5" />
                                                                {appt.phone}
                                                            </a>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">{appt.service_type}</p>
                                                    {appt.notes && <p className="text-xs text-muted-foreground/70">הערות: {appt.notes}</p>}
                                                </div>

                                                {/* Right: Actions */}
                                                <div className="flex items-center gap-1">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => openEditModal(appt)}
                                                        className="h-8 w-8 rounded-lg hover:bg-muted"
                                                    >
                                                        <Edit3 className="w-3.5 h-3.5 text-muted-foreground" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => setDeletingId(appt.id)}
                                                        className="h-8 w-8 rounded-lg hover:bg-destructive/10"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5 text-destructive/70" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}

            {/* Add/Edit Modal */}
            <Dialog open={showAddModal || !!editingAppointment} onOpenChange={(open) => {
                if (!open) { setShowAddModal(false); setEditingAppointment(null); resetForm(); }
            }}>
                <DialogContent className="sm:max-w-md rounded-2xl" dir="rtl">
                    <DialogHeader>
                        <DialogTitle>{editingAppointment ? "עריכת תור" : "תור חדש"}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-2">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">שם מלא *</label>
                            <Input
                                value={formData.client_name}
                                onChange={(e) => setFormData((p) => ({ ...p, client_name: e.target.value }))}
                                placeholder="שם הלקוחה"
                                className="rounded-xl"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">טלפון *</label>
                            <Input
                                value={formData.phone}
                                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                                placeholder="050-1234567"
                                className="rounded-xl"
                                dir="ltr"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">אימייל</label>
                            <Input
                                value={formData.email}
                                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                                placeholder="example@email.com"
                                className="rounded-xl"
                                dir="ltr"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">טיפול</label>
                            <Select value={formData.service_type} onValueChange={(v) => setFormData((p) => ({ ...p, service_type: v }))}>
                                <SelectTrigger className="rounded-xl">
                                    <SelectValue placeholder="בחרי טיפול" />
                                </SelectTrigger>
                                <SelectContent>
                                    {treatmentOptions.map((t) => (
                                        <SelectItem key={t} value={t}>{t}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">תאריך *</label>
                                <Input
                                    type="date"
                                    value={formData.appointment_date}
                                    onChange={(e) => setFormData((p) => ({ ...p, appointment_date: e.target.value }))}
                                    className="rounded-xl"
                                    dir="ltr"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">שעה *</label>
                                <Input
                                    type="time"
                                    value={formData.appointment_time}
                                    onChange={(e) => setFormData((p) => ({ ...p, appointment_time: e.target.value }))}
                                    className="rounded-xl"
                                    dir="ltr"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">הערות</label>
                            <Input
                                value={formData.notes}
                                onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                                placeholder="הערות נוספות..."
                                className="rounded-xl"
                            />
                        </div>
                        <Button
                            onClick={editingAppointment ? handleEdit : handleAdd}
                            disabled={createMutation.isPending || updateMutation.isPending}
                            className="w-full bg-gradient-gold text-white rounded-xl h-11"
                        >
                            {(createMutation.isPending || updateMutation.isPending) ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : editingAppointment ? "שמירה" : "הוספת תור"}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Delete Alert */}
            <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
                <AlertDialogContent dir="rtl" className="rounded-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle>מחיקת תור</AlertDialogTitle>
                        <AlertDialogDescription>האם למחוק את התור לצמיתות? פעולה זו אינה ניתנת לביטול.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-row-reverse gap-2">
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90 text-white rounded-xl">מחיקה</AlertDialogAction>
                        <AlertDialogCancel className="rounded-xl">ביטול</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </motion.div>
    );
};

export default AdminAppointments;
