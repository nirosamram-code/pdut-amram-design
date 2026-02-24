import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "אלישבע",
    text: "פדות היא אמנית אמיתית. הגבות שלי מעולם לא נראו טוב יותר! הדיוק והמסירות שלה פשוט יוצאי דופן.",
  },
  {
    name: "כרמית",
    text: "פדות נתנה לי תחושת ביטחון מהרגע הראשון. התוצאה נראית טבעית ומחמיאה בטירוף.",
  },
  {
    name: "בת חן",
    text: "הטיפול הכי טוב שעשיתי. שירות מקצועי, אווירה מדהימה ואני לא מפסיקה לקבל מחמאות על הגבות שלי.",
  },
];

const StarRating = () => (
  <div className="flex justify-end gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-5 h-5 fill-gold text-gold" />
    ))}
  </div>
);

export const Testimonials = () => {
  return (
    <section className="py-20 px-6 bg-gradient-hero">
      <div className="container max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            לקוחות מספרות
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="w-12 h-px bg-border" />
            <span className="w-2 h-2 rounded-full bg-gold/50" />
            <span className="w-12 h-px bg-border" />
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="h-full bg-card border border-border/50 shadow-card hover:shadow-elevated transition-shadow duration-300">
                <CardContent className="p-6 text-right">
                  <StarRating />
                  <p className="text-foreground leading-relaxed mb-4">
                    "{testimonial.text}"
                  </p>
                  <p className="text-primary font-medium">— {testimonial.name}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
