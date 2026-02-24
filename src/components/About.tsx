import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-card">
      <div className="container max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Section Label */}
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="w-12 h-px bg-gold/50" />
            <span className="text-sm font-medium text-gold tracking-wider">אודות</span>
            <span className="w-12 h-px bg-gold/50" />
          </div>
          
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-8">
            מומחיות ומקצועיות
            <span className="text-gradient-gold font-medium"> בכל פרט</span>
          </h2>
          
          {/* Bio Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg text-muted-foreground leading-relaxed mb-6"
          >
            שמי פדות עמרם, ובמשך 8 שנים אני מתמחה בעיצוב גבות מקצועי והסרת שיער פנים. 
            הגישה שלי מבוססת על דיוק, תשומת לב לפרטים הקטנים, והתאמה אישית לכל לקוחה.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            אני מאמינה שגבות מעוצבות היטב הן המסגרת המושלמת לפנים, ומקפידה להעניק לכל לקוחה 
            חוויה מפנקת ותוצאות מדויקות שמדגישות את היופי הטבעי שלה.
          </motion.p>
          
          {/* Decorative Element */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-12 mx-auto w-24 h-0.5 bg-gradient-gold rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
};
