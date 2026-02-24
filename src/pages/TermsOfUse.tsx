import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const TermsOfUse = () => {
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
                        <FileText className="w-4 h-4 text-gold/60" />
                        <span className="text-sm">תנאי שימוש</span>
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
                        <FileText className="w-7 h-7 text-gold" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                        תנאי שימוש
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        עדכון אחרון: פברואר 2026
                    </p>
                </div>

                <div className="space-y-8 text-foreground/90 leading-relaxed">
                    {/* General */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">1. כללי</h2>
                        <p className="text-sm">
                            ברוכה הבאה לאתר של פדות עמרם — מעצבת גבות (להלן: "העסק" או "נותנת השירות").
                            השימוש באתר זה, לרבות קביעת תורים דרכו, מהווה הסכמה לתנאי השימוש המפורטים להלן.
                            אנא קראי את התנאים בעיון לפני השימוש באתר. במידה ואינך מסכימה לתנאים אלה,
                            אנא הימנעי משימוש באתר.
                        </p>
                    </section>

                    {/* Booking Process */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">2. תהליך קביעת תור</h2>
                        <ul className="space-y-3 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>קביעת תור באתר מותנית במילוי שם מלא, מספר טלפון ובחירת סוג טיפול, תאריך ושעה.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>קביעת התור מהווה אישור לתנאים אלה והתחייבות להגיע בתאריך ובשעה שנקבעו.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>העסק שומר לעצמו את הזכות לאשר, לדחות או לשנות תורים בהתאם לזמינות.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>אנו נעשה מאמץ לאשר את התור שלך בהקדם האפשרי באמצעות הודעת וואטסאפ או שיחת טלפון.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Cancellation Policy */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">3. מדיניות ביטולים</h2>
                        <div className="bg-gold/5 border border-gold/20 rounded-xl p-4 mb-4">
                            <p className="text-sm font-medium text-foreground">
                                ⚠️ ביטול תור חייב להתבצע לפחות <strong>24 שעות</strong> לפני מועד התור שנקבע.
                            </p>
                        </div>
                        <ul className="space-y-3 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>ביטול שיתקבל פחות מ-24 שעות לפני התור עלול לגרור חיוב מלא או חלקי בגין הטיפול.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>אי-הגעה ללא הודעה מוקדמת ("No Show") תיחשב כביטול מאוחר ותחויב בהתאם.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>ביטולים ושינויים ניתן לבצע דרך הוואטסאפ בלבד: <a href="https://wa.me/972587950339" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">058-7950339</a>.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Late Arrival */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">4. איחור לתור</h2>
                        <ul className="space-y-3 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>אנא הגיעי <strong>בזמן</strong> לתור שנקבע. איחור של עד 10 דקות יתקבל, אך עלול לקצר את זמן הטיפול.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>איחור של יותר מ-15 דקות ייחשב כאי-הגעה, והתור עשוי להתבטל לטובת לקוחות אחרות.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>במקרה של עיכוב, נא ליידע אותנו בהקדם באמצעות הודעת וואטסאפ או שיחת טלפון.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Liability */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">5. אחריות על השירות</h2>
                        <ul className="space-y-3 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>כל הטיפולים מבוצעים על ידי מעצבת מוסמכת ומנוסה, תוך שימוש בחומרים איכותיים בלבד.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>על הלקוחה לדווח מראש על רגישויות, אלרגיות, מצבים רפואיים או תרופות שעלולות להשפיע על הטיפול.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>העסק לא יישא באחריות לתוצאות הנובעות מאי-גילוי מידע רפואי רלוונטי.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>אם התוצאה לא עונה על ציפיותייך, נשמח לדון בפתרון מתאים — אנא צרי קשר תוך 48 שעות מהטיפול.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Pricing */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">6. מחירים ותשלום</h2>
                        <ul className="space-y-3 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>המחירים המוצגים באתר הם מחירי מחירון ועשויים להשתנות ללא הודעה מוקדמת.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>התשלום מתבצע ישירות במקום, בתום הטיפול.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>מבצעים, הנחות וחבילות מיוחדות בתוקף לזמן מוגבל בלבד כמצוין באתר.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Website Usage */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">7. שימוש באתר</h2>
                        <ul className="space-y-3 text-sm mr-4">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>השימוש באתר מותר למטרות חוקיות בלבד, ולצורך קבלת מידע וקביעת תורים.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>אין להעתיק, לשכפל או להשתמש בתכנים מהאתר ללא אישור מראש ובכתב.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold/70 mt-2 shrink-0" />
                                <span>העסק רשאי לעדכן את תנאי השימוש מעת לעת. המשך השימוש באתר לאחר עדכון מהווה הסכמה לתנאים המעודכנים.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Contact */}
                    <section className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/30 p-6 md:p-8 shadow-soft">
                        <h2 className="text-lg font-semibold text-foreground mb-3">8. יצירת קשר</h2>
                        <p className="text-sm">
                            לכל שאלה בנוגע לתנאי שימוש אלה, ניתן לפנות אלינו:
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

export default TermsOfUse;
