import { motion } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
    return (
        <div dir="rtl" className="min-h-screen bg-background">
            {/* Header Bar */}
            <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
                <div className="container flex items-center justify-between h-16 px-6">
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-sm font-medium text-gold hover:text-foreground transition-colors duration-300"
                    >
                        <ArrowRight className="w-4 h-4" />
                        חזרה לדף הבית
                    </Link>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Shield className="w-4 h-4 text-gold/60" />
                        <span className="text-sm">מדיניות פרטיות</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="container max-w-3xl mx-auto px-6 pt-28 pb-20"
            >
                <div className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold/10 mb-4">
                        <Shield className="w-7 h-7 text-gold" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                        מדיניות פרטיות
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        עדכון אחרון: פברואר 2026
                    </p>
                </div>

                <div className="space-y-8 text-foreground/90 leading-relaxed">
                    {/* Introduction */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">1. מבוא</h2>
                        <p className="text-sm">
                            פדות עמרם – מעצבת גבות (להלן: "העסק", "אנחנו") מכבדת את פרטיותך ומחויבת להגן על המידע האישי שלך.
                            מדיניות פרטיות זו מפרטת כיצד אנו אוספים, מאחסנים, משתמשים ומגנים על המידע האישי שלך,
                            בהתאם לחוק הגנת הפרטיות, התשמ"א-1981 ותקנות הגנת הפרטיות (אבטחת מידע), התשע"ז-2017,
                            וכן בהתאם לעקרונות ה-GDPR הרלוונטיים.
                        </p>
                    </section>

                    {/* Data Collection */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">2. מידע שאנו אוספים</h2>
                        <p className="text-sm mb-3">
                            אנו אוספים אך ורק את המידע הדרוש לצורך מתן השירות וניהול התורים:
                        </p>
                        <ul className="space-y-2 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>שם מלא</strong> — לצורך זיהוי וניהול התור שלך.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>מספר טלפון</strong> — ליצירת קשר, תזכורות ואישורי תור.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>סוג הטיפול המבוקש</strong> — לצורך הכנת הציוד והחומרים המתאימים.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>תאריך ושעת התור</strong> — לתיאום וניהול יומן התורים.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>הערות</strong> — מידע נוסף שתבחרי לשתף, כגון רגישויות או העדפות.</span>
                            </li>
                        </ul>
                        <p className="text-sm mt-4 text-muted-foreground">
                            אנו <strong>לא</strong> אוספים כתובת אימייל, מספר תעודת זהות, פרטי תשלום או כל מידע רגיש אחר דרך האתר.
                        </p>
                    </section>

                    {/* Data Storage */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">3. אחסון ואבטחת מידע</h2>
                        <p className="text-sm mb-3">
                            המידע האישי שלך מאוחסן בצורה מאובטחת באמצעות פלטפורמת <strong>Supabase</strong>, המספקת:
                        </p>
                        <ul className="space-y-2 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>הצפנת מידע בזמן העברה (SSL/TLS) ובמנוחה (encryption at rest).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>בקרת גישה מבוססת הרשאות (Row Level Security — RLS).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>גיבויים אוטומטיים ושרתים מאובטחים בתקני SOC2.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Data Usage */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">4. שימוש במידע</h2>
                        <p className="text-sm mb-3">
                            אנו משתמשים במידע שלך אך ורק למטרות הבאות:
                        </p>
                        <ul className="space-y-2 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>קביעה, אישור וניהול תורים.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>יצירת קשר בנוגע לתור (תזכורות, שינויים, ביטולים).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>שיפור השירות וחוויית המשתמשת באתר.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Third Parties */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">5. שיתוף מידע עם צדדים שלישיים</h2>
                        <p className="text-sm">
                            אנו <strong>לא משתפים, מוכרים או מעבירים</strong> את המידע האישי שלך לצדדים שלישיים,
                            למעט במקרים הבאים:
                        </p>
                        <ul className="space-y-2 text-sm mr-4 mt-3">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>כאשר נדרש על פי חוק או צו בית משפט.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>לצורך אספקה טכנית של השירות (Supabase לאחסון מידע בלבד).</span>
                            </li>
                        </ul>
                    </section>

                    {/* User Rights */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">6. זכויותייך</h2>
                        <p className="text-sm mb-3">
                            בהתאם לחוק הגנת הפרטיות הישראלי ולעקרונות ה-GDPR, עומדות לך הזכויות הבאות:
                        </p>
                        <ul className="space-y-2 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>זכות עיון</strong> — לבקש לראות את המידע שאנו מחזיקים עלייך.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>זכות תיקון</strong> — לבקש לתקן מידע שגוי או לא מדויק.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span><strong>זכות מחיקה</strong> — לבקש למחוק את המידע האישי שלך ממערכותינו.</span>
                            </li>
                        </ul>
                        <p className="text-sm mt-4 text-muted-foreground">
                            לכל בקשה ניתן ליצור קשר דרך הוואטסאפ שלנו או בטלפון 058-7950339.
                        </p>
                    </section>

                    {/* Contact */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">7. יצירת קשר</h2>
                        <p className="text-sm">
                            לשאלות בנושא מדיניות פרטיות זו, ניתן לפנות אלינו:
                        </p>
                        <div className="mt-3 text-sm space-y-1">
                            <p><strong>פדות עמרם — מעצבת גבות</strong></p>
                            <p>טלפון: <a href="tel:0587950339" className="text-gold hover:underline">058-7950339</a></p>
                            <p>וואטסאפ: <a href="https://wa.me/972587950339" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">שלחי הודעה</a></p>
                        </div>
                    </section>
                </div>
            </motion.main>
        </div>
    );
};

export default PrivacyPolicy;
