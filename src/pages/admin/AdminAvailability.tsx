import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import {
    Clock,
    Plus,
    Trash2,
    Loader2,
    CalendarDays,
    Ban,
    Save,
    Shield,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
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
import { useToast } from "@/hooks/use-toast";
import {
    useWorkingHours,
    useUpdateWorkingHours,
    useBlockedSlots,
    useCreateBlockedSlot,
    useDeleteBlockedSlot,
    type WorkingHours,
} from "@/hooks/useAvailability";
import { cn } from "@/lib/utils";

const hebrewDays = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

const AdminAvailability = () => {
    const { toast } = useToast();
    const { data: workingHours = [], isLoading: whLoading } = useWorkingHours();
    const { data: blockedSlots = [], isLoading: bsLoading } = useBlockedSlots();
    const updateWH = useUpdateWorkingHours();
    const createBlock = useCreateBlockedSlot();
    const deleteBlock = useDeleteBlockedSlot();

    const [editingHours, setEditingHours] = useState<Record<string, { start_time: string; end_time: string; is_active: boolean }>>({});
    const [showBlockModal, setShowBlockModal] = useState(false);
    const [deletingBlockId, setDeletingBlockId] = useState<string | null>(null);
    const [blockForm, setBlockForm] = useState({
        block_date: "",
        start_time: "09:00",
        end_time: "18:00",
        reason: "",
        is_full_day: true,
    });

    // Initialize edit state from data
    const getHoursValue = (wh: WorkingHours) => {
        if (editingHours[wh.id]) return editingHours[wh.id];
        return { start_time: wh.start_time, end_time: wh.end_time, is_active: wh.is_active };
    };

    const handleHoursChange = (id: string, field: string, value: string | boolean) => {
        setEditingHours((prev) => ({
            ...prev,
            [id]: {
                ...prev[id],
                ...workingHours.find((wh) => wh.id === id),
                ...prev[id],
                [field]: value,
            },
        }));
    };

    const saveWorkingHours = async (wh: WorkingHours) => {
        const values = editingHours[wh.id];
        if (!values) return;
        try {
            await updateWH.mutateAsync({
                id: wh.id,
                start_time: values.start_time,
                end_time: values.end_time,
                is_active: values.is_active,
            });
            setEditingHours((prev) => {
                const next = { ...prev };
                delete next[wh.id];
                return next;
            });
            toast({ title: "שעות הפעילות עודכנו ✓" });
        } catch {
            toast({ title: "שגיאה", description: "לא ניתן לעדכן", variant: "destructive" });
        }
    };

    const handleAddBlock = async () => {
        if (!blockForm.block_date) {
            toast({ title: "שגיאה", description: "נא לבחור תאריך", variant: "destructive" });
            return;
        }
        try {
            await createBlock.mutateAsync({
                block_date: blockForm.block_date,
                start_time: blockForm.is_full_day ? "00:00" : blockForm.start_time,
                end_time: blockForm.is_full_day ? "23:59" : blockForm.end_time,
                reason: blockForm.reason || null,
                is_full_day: blockForm.is_full_day,
            });
            toast({ title: "חסימה נוספה ✓" });
            setShowBlockModal(false);
            setBlockForm({ block_date: "", start_time: "09:00", end_time: "18:00", reason: "", is_full_day: true });
        } catch {
            toast({ title: "שגיאה", description: "לא ניתן להוסיף חסימה", variant: "destructive" });
        }
    };

    const handleDeleteBlock = async () => {
        if (!deletingBlockId) return;
        try {
            await deleteBlock.mutateAsync(deletingBlockId);
            toast({ title: "החסימה הוסרה" });
            setDeletingBlockId(null);
        } catch {
            toast({ title: "שגיאה", variant: "destructive" });
        }
    };

    const isLoading = whLoading || bsLoading;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            {/* Header */}
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">ניהול זמינות</h1>
                <p className="text-muted-foreground mt-1">הגדרת שעות פעילות וחסימת תאריכים</p>
            </div>

            {/* Working Hours */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-gold" />
                    <h2 className="text-lg font-semibold text-foreground">שעות פעילות</h2>
                </div>

                <Card className="bg-card/60 backdrop-blur-sm border-border/30 rounded-2xl">
                    <CardContent className="p-4 md:p-6 space-y-3">
                        {workingHours.map((wh) => {
                            const values = getHoursValue(wh);
                            const hasChanges = !!editingHours[wh.id];

                            return (
                                <motion.div
                                    key={wh.id}
                                    className={cn(
                                        "flex items-center gap-3 md:gap-4 p-3 rounded-xl border transition-all",
                                        values.is_active
                                            ? "bg-muted/40 border-border/30"
                                            : "bg-muted/10 border-border/10 opacity-60"
                                    )}
                                >
                                    {/* Day name */}
                                    <div className="w-16 md:w-20">
                                        <span className="font-medium text-sm text-foreground">
                                            {hebrewDays[wh.day_of_week]}
                                        </span>
                                    </div>

                                    {/* Toggle */}
                                    <Switch
                                        checked={values.is_active}
                                        onCheckedChange={(checked) => handleHoursChange(wh.id, "is_active", checked)}
                                    />

                                    {/* Time inputs */}
                                    {values.is_active && (
                                        <div className="flex items-center gap-2 flex-1">
                                            <Input
                                                type="time"
                                                value={values.start_time}
                                                onChange={(e) => handleHoursChange(wh.id, "start_time", e.target.value)}
                                                className="h-9 rounded-lg text-xs text-center w-24"
                                                dir="ltr"
                                            />
                                            <span className="text-muted-foreground text-xs">—</span>
                                            <Input
                                                type="time"
                                                value={values.end_time}
                                                onChange={(e) => handleHoursChange(wh.id, "end_time", e.target.value)}
                                                className="h-9 rounded-lg text-xs text-center w-24"
                                                dir="ltr"
                                            />
                                        </div>
                                    )}

                                    {/* Save button */}
                                    {hasChanges && (
                                        <Button
                                            size="sm"
                                            onClick={() => saveWorkingHours(wh)}
                                            disabled={updateWH.isPending}
                                            className="bg-gradient-gold text-white rounded-lg h-8 px-3 text-xs gap-1"
                                        >
                                            {updateWH.isPending ? (
                                                <Loader2 className="w-3 h-3 animate-spin" />
                                            ) : (
                                                <>
                                                    <Save className="w-3 h-3" />
                                                    שמור
                                                </>
                                            )}
                                        </Button>
                                    )}
                                </motion.div>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>

            {/* Blocked Slots */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Ban className="w-5 h-5 text-gold" />
                        <h2 className="text-lg font-semibold text-foreground">חסימת תאריכים</h2>
                    </div>
                    <Button
                        onClick={() => setShowBlockModal(true)}
                        variant="outline"
                        className="rounded-xl gap-2 border-gold/30 text-gold hover:bg-gold/5"
                    >
                        <Plus className="w-4 h-4" />
                        חסימה חדשה
                    </Button>
                </div>

                <Card className="bg-card/60 backdrop-blur-sm border-border/30 rounded-2xl">
                    <CardContent className="p-4 md:p-6">
                        {blockedSlots.length === 0 ? (
                            <div className="text-center py-10">
                                <Shield className="w-10 h-10 text-muted-foreground/20 mx-auto mb-2" />
                                <p className="text-sm text-muted-foreground">אין חסימות פעילות</p>
                            </div>
                        ) : (
                            <div className="space-y-2.5">
                                {blockedSlots.map((block) => (
                                    <motion.div
                                        key={block.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center justify-between p-3 rounded-xl bg-red-50/50 border border-red-100/50"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                                                <CalendarDays className="w-4 h-4 text-red-500" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm text-foreground">
                                                    {block.block_date}
                                                    {block.is_full_day
                                                        ? " — יום שלם"
                                                        : ` — ${block.start_time}-${block.end_time}`}
                                                </p>
                                                {block.reason && (
                                                    <p className="text-xs text-muted-foreground">{block.reason}</p>
                                                )}
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setDeletingBlockId(block.id)}
                                            className="h-8 w-8 rounded-lg hover:bg-red-100"
                                        >
                                            <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                        </Button>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Add Block Modal */}
            <Dialog open={showBlockModal} onOpenChange={setShowBlockModal}>
                <DialogContent className="sm:max-w-md rounded-2xl" dir="rtl">
                    <DialogHeader>
                        <DialogTitle>חסימה חדשה</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-2">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">תאריך *</label>
                            <Input
                                type="date"
                                value={blockForm.block_date}
                                onChange={(e) => setBlockForm((p) => ({ ...p, block_date: e.target.value }))}
                                className="rounded-xl"
                                dir="ltr"
                            />
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40">
                            <label className="text-sm font-medium">חסימת יום שלם</label>
                            <Switch
                                checked={blockForm.is_full_day}
                                onCheckedChange={(checked) =>
                                    setBlockForm((p) => ({ ...p, is_full_day: checked }))
                                }
                            />
                        </div>

                        {!blockForm.is_full_day && (
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">משעה</label>
                                    <Input
                                        type="time"
                                        value={blockForm.start_time}
                                        onChange={(e) => setBlockForm((p) => ({ ...p, start_time: e.target.value }))}
                                        className="rounded-xl"
                                        dir="ltr"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium">עד שעה</label>
                                    <Input
                                        type="time"
                                        value={blockForm.end_time}
                                        onChange={(e) => setBlockForm((p) => ({ ...p, end_time: e.target.value }))}
                                        className="rounded-xl"
                                        dir="ltr"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">סיבה (אופציונלי)</label>
                            <Input
                                value={blockForm.reason}
                                onChange={(e) => setBlockForm((p) => ({ ...p, reason: e.target.value }))}
                                placeholder="חופשה, הפסקה..."
                                className="rounded-xl"
                            />
                        </div>

                        <Button
                            onClick={handleAddBlock}
                            disabled={createBlock.isPending}
                            className="w-full bg-gradient-gold text-white rounded-xl h-11"
                        >
                            {createBlock.isPending ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                "הוספת חסימה"
                            )}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Delete Block Alert */}
            <AlertDialog open={!!deletingBlockId} onOpenChange={() => setDeletingBlockId(null)}>
                <AlertDialogContent dir="rtl" className="rounded-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle>הסרת חסימה</AlertDialogTitle>
                        <AlertDialogDescription>
                            האם להסיר את החסימה? השעות יחזרו להיות זמינות להזמנה.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-row-reverse gap-2">
                        <AlertDialogAction
                            onClick={handleDeleteBlock}
                            className="bg-destructive hover:bg-destructive/90 text-white rounded-xl"
                        >
                            הסרה
                        </AlertDialogAction>
                        <AlertDialogCancel className="rounded-xl">ביטול</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </motion.div>
    );
};

export default AdminAvailability;
