import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import { PriceCard } from "./PriceCard";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, Clock, Send, Loader2 } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./ui/input";
import { HebrewCalendar } from "./ui/hebrew-calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Card, CardContent } from "./ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const services = [
  { title: "עיצוב גבות", price: 80 },
  { title: "שפם", price: 40 },
  { title: "הורדת שיער פנים", price: 90 },
  { title: "עורף", price: 60 },
  { title: "עיצוב גבות ושפם", price: 90 },
  { title: "טיפול כולל גבות + שפם + פנים + עורף", price: 200 },
];

const WEB3FORMS_ACCESS_KEY = "8b0a1ae2-6566-4d92-9c78-06f25d66a9c1";

const allTimeSlots = ["9:30", "11:20", "12:00", "19:30", "20:20", "21:00", "21:40"];

const hebrewDayNames = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

const formSchema = z.object({
  fullName: z.string().trim().min(2, { message: "נא להזין שם מלא" }).max(100),
  phone: z.string().trim().min(9, { message: "מספר טלפון לא תקין" }).max(15).regex(/^[0-9+\-\s]+$/, { message: "מספר טלפון לא תקין" }),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

type WizardStep = "services" | "date" | "time" | "details";

const stepIndex: Record<WizardStep, number> = {
  services: 0,
  date: 1,
  time: 2,
  details: 3,
};

const stepLabels = ["שירותים", "תאריך", "שעה", "פרטים"];

const ProgressBar = ({ currentStep }: { currentStep: WizardStep }) => {
  const current = stepIndex[currentStep];
  return (
    <div className="flex items-center gap-1.5 w-full max-w-sm mx-auto mb-8">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
          <motion.div
            className={`h-1.5 w-full rounded-full transition-colors duration-500 ${i <= current ? "bg-gold" : "bg-border"
              }`}
            initial={false}
            animate={i <= current ? { scaleX: 1 } : { scaleX: 1 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          />
          <span className={`text-[10px] transition-colors duration-300 ${i <= current ? "text-gold font-medium" : "text-muted-foreground"
            }`}>{stepLabels[i]}</span>
        </div>
      ))}
    </div>
  );
};

export const PriceList = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [step, setStep] = useState<WizardStep>("services");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", phone: "", notes: "" },
  });

  useEffect(() => {
    const fetchBookedTimes = async () => {
      if (!selectedDate) { setBookedTimes([]); return; }
      const formattedDate = format(selectedDate, "yyyy-MM-dd");
      const dayStart = `${formattedDate}T00:00:00`;
      const dayEnd = `${formattedDate}T23:59:59`;
      const { data, error } = await supabase
        .from("bookings")
        .select("booking_time")
        .eq("booking_date", formattedDate);
      if (error) { console.error("Error fetching bookings:", error); return; }
      setBookedTimes(data?.map((b) => b.booking_time).filter(Boolean) || []);
    };
    fetchBookedTimes();
  }, [selectedDate]);

  const availableTimeSlots = allTimeSlots.filter((slot) => !bookedTimes.includes(slot));

  const handleContinue = () => {
    if (selectedServices.length === 0) return;
    setStep("date");
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setSelectedTime("");
      setStep("time");
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep("details");
  };

  const handleBack = () => {
    if (step === "date") { setStep("services"); }
    else if (step === "time") { setStep("date"); setSelectedTime(""); }
    else if (step === "details") { setStep("time"); }
  };

  const onSubmit = async (data: FormData) => {
    if (!selectedDate || !selectedTime) return;
    setIsSubmitting(true);
    try {
      const treatmentValue = selectedServices.join(", ");
      const formattedDate = format(selectedDate, "dd/MM/yyyy", { locale: he });
      const dbFormattedDate = format(selectedDate, "yyyy-MM-dd");

      const { error: dbError } = await supabase.from("bookings").insert({
        client_name: data.fullName,
        phone: data.phone,
        booking_date: dbFormattedDate,
        booking_time: selectedTime,
        appointment_date: `${dbFormattedDate} ${selectedTime}`,
        service_type: treatmentValue || "לא צוין",
        notes: data.notes || null,
      });

      if (dbError) {
        if (dbError.code === "23505") {
          toast({ title: "השעה כבר תפוסה", description: "מישהי כבר תפסה את השעה הזו. אנא בחרי שעה אחרת.", variant: "destructive" });
          setStep("time");
          return;
        }
        throw dbError;
      }

      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `תור חדש - ${data.fullName}`,
          from_name: "Elegant Brows",
          to: "pdut61@gmail.com",
          name: data.fullName,
          phone: data.phone,
          treatment: treatmentValue,
          date: formattedDate,
          time: selectedTime,
          message: `פרטי הלקוחה:\nשם: ${data.fullName}\nטלפון: ${data.phone}\nהערות: ${data.notes || "אין"}\n\nפרטי התור:\nטיפולים: ${treatmentValue}\nתאריך: ${formattedDate}\nשעה: ${selectedTime}`,
        }),
      });

      setIsSuccess(true);
      // Trigger confetti
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
      setTimeout(() => confetti({ particleCount: 80, spread: 100, origin: { y: 0.5 } }), 300);
      form.reset();
      setSelectedDate(undefined);
      setSelectedTime("");
      setSelectedServices([]);
      setStep("services");
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast({ title: "שגיאה", description: "אירעה שגיאה בשליחת הטופס. נסה שנית.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sectionTitle = step === "services" ? (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center mb-12"
    >
      <div className="inline-flex items-center gap-3 mb-8">
        <span className="w-12 h-px bg-gold/50" />
        <span className="text-sm font-medium text-gold tracking-wider">מחירון</span>
        <span className="w-12 h-px bg-gold/50" />
      </div>
      <h2 className="text-3xl md:text-4xl font-light text-foreground">
        השירותים
        <span className="text-gradient-gold font-medium"> שלנו</span>
      </h2>
    </motion.div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-4"
    >
      <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
        קביעת תור
      </h2>
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="w-12 h-px bg-border" />
        <span className="w-2 h-2 rounded-full bg-gold/50" />
        <span className="w-12 h-px bg-border" />
      </div>
    </motion.div>
  );

  if (isSuccess) {
    return (
      <section id="prices" ref={ref} className="py-24 px-6 bg-background">
        <div className="container max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <Card className="bg-card border border-border/50 shadow-card rounded-3xl">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">תודה! התור נקבע בהצלחה</h3>
                <p className="text-muted-foreground">ניצור איתך קשר בהקדם לאישור סופי</p>
                <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-6">קביעת תור נוסף</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="prices" ref={ref} className="py-24 px-2 sm:px-6 bg-background">
      <div className="container max-w-2xl mx-auto px-0 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div key={step === "services" ? "services-title" : "booking-title"}>
            {sectionTitle}
          </motion.div>
        </AnimatePresence>

        {step !== "services" && <ProgressBar currentStep={step} />}

        <AnimatePresence mode="wait">
          {/* Step 1: Services */}
          {step === "services" && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div className="relative">
                <div className="max-h-[420px] overflow-y-auto space-y-3 pb-20 scrollbar-thin">
                  {services.map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.07, duration: 0.35 }}
                    >
                      <PriceCard
                        title={service.title}
                        price={service.price}
                        index={index}
                        selected={selectedServices.includes(service.title)}
                        onClick={() =>
                          setSelectedServices(prev =>
                            prev.includes(service.title)
                              ? prev.filter(s => s !== service.title)
                              : [...prev, service.title]
                          )
                        }
                      />
                    </motion.div>
                  ))}
                </div>
                <div className="sticky bottom-0 pt-4 bg-gradient-to-t from-background via-background to-transparent">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={handleContinue}
                      disabled={selectedServices.length === 0}
                      className="w-full h-14 text-lg font-semibold rounded-2xl bg-gold hover:bg-gold/90 text-white disabled:opacity-40 transition-all"
                    >
                      המשך
                      <ChevronLeft className="w-5 h-5 mr-1" />
                    </Button>
                  </motion.div>
                </div>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-center text-sm text-muted-foreground mt-6"
              >
                * המחירים כוללים מע״מ. לקביעת תור צרי קשר
              </motion.p>
            </motion.div>
          )}

          {/* Step 2: Date */}
          {step === "date" && (
            <motion.div
              key="date"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card className="bg-card border border-border/50 shadow-card rounded-3xl overflow-hidden">
                <CardContent className="p-3 sm:p-6 md:p-8">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 mr-auto"
                  >
                    <ChevronRight className="w-4 h-4" />
                    חזרה
                  </button>
                  <motion.div
                    className="flex justify-center w-full"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.4 }}
                  >
                    <HebrewCalendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={handleDateSelect}
                      disabled={(date) => date < new Date() || date.getDay() === 6}
                      className="p-1 sm:p-3 pointer-events-auto w-full"
                    />
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Time */}
          {step === "time" && selectedDate && (
            <motion.div
              key="time"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card className="bg-card border border-border/50 shadow-card rounded-3xl overflow-hidden">
                <CardContent className="p-4 sm:p-6 md:p-8">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 mr-auto"
                  >
                    <ChevronRight className="w-4 h-4" />
                    חזרה
                  </button>
                  <motion.div
                    className="text-center mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <h3 className="text-xl font-semibold text-foreground">
                      {format(selectedDate, "dd/MM/yyyy")} ({hebrewDayNames[selectedDate.getDay()]})
                    </h3>
                    <p className="text-gold font-medium mt-1">בחירת שעה</p>
                  </motion.div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableTimeSlots.length > 0 ? (
                      availableTimeSlots.map((slot, i) => (
                        <motion.button
                          key={slot}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleTimeSelect(slot)}
                          className="flex items-center justify-center gap-2 px-4 py-4 rounded-2xl border-2 border-border bg-card hover:border-gold hover:bg-gold/5 transition-colors text-foreground font-medium text-lg"
                        >
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          {slot}
                        </motion.button>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-center py-8 col-span-full">אין שעות פנויות ביום זה</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Details */}
          {step === "details" && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card className="bg-card border border-border/50 shadow-card rounded-3xl overflow-hidden">
                <CardContent className="p-6 md:p-8">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 mr-auto"
                  >
                    <ChevronRight className="w-4 h-4" />
                    חזרה
                  </button>
                  <div className="text-center mb-6 space-y-1">
                    <p className="text-sm text-foreground font-medium">
                      {selectedDate && format(selectedDate, "dd/MM/yyyy")} ({selectedDate && hebrewDayNames[selectedDate.getDay()]}) | {selectedTime}
                    </p>
                    {selectedServices.length > 0 && (
                      <p className="text-sm text-gold">{selectedServices.join(" • ")}</p>
                    )}
                  </div>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem className="text-right">
                          <FormLabel>שם מלא *</FormLabel>
                          <FormControl><Input placeholder="הזיני את שמך המלא" className="text-right" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem className="text-right">
                          <FormLabel>טלפון *</FormLabel>
                          <FormControl><Input placeholder="050-1234567" className="text-right" dir="ltr" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="notes" render={({ field }) => (
                        <FormItem className="text-right">
                          <FormLabel>הערות</FormLabel>
                          <FormControl><Textarea placeholder="הערות נוספות..." className="text-right resize-none min-h-[80px]" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <Button
                        type="submit"
                        className="w-full h-14 text-lg font-semibold rounded-2xl bg-gold hover:bg-gold/90 text-white"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <><Loader2 className="w-4 h-4 animate-spin ml-2" />שולח...</>
                        ) : (
                          <><Send className="w-4 h-4 ml-2" />אישור תור</>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
