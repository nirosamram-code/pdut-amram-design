import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
export const Footer = () => {
  return <footer className="py-16 px-6 bg-card border-t border-border pb-32 md:pb-16">
    <div className="container max-w-2xl mx-auto text-center">
      {/* Desktop CTA Buttons */}
      <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="hidden md:flex justify-center gap-4 mb-12">
        {/* WhatsApp Button */}
        <a href="https://wa.me/972587950339" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-4 px-8 bg-[#25D366] text-primary-foreground rounded-full font-medium shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
          <MessageCircle className="w-5 h-5" />
          <span>שלחי הודעה בווטסאפ</span>
        </a>

        {/* Phone Button */}
        <a href="tel:0587950339" className="flex items-center gap-3 py-4 px-8 bg-gradient-gold text-primary-foreground rounded-full font-medium shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
          <Phone className="w-5 h-5" />
          <span>חייגי עכשיו</span>
        </a>
      </motion.div>

      {/* Branding */}
      <motion.div initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} viewport={{
        once: true
      }} transition={{
        delay: 0.2,
        duration: 0.6
      }}>
        <h3 className="text-xl font-medium text-foreground mb-2">פדות עמרם</h3>
        <p className="text-muted-foreground text-sm">מעצבת לגבות וטיפוח הפנים</p>

        {/* Legal Links */}
        <div className="mt-6">
          <p className="text-xs font-medium text-muted-foreground mb-2">מידע משפטי</p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/privacy"
              className="text-xs text-muted-foreground/80 hover:text-gold transition-colors duration-300"
            >
              מדיניות פרטיות
            </Link>
            <span className="w-1 h-1 rounded-full bg-border" />
            <Link
              to="/terms"
              className="text-xs text-muted-foreground/80 hover:text-gold transition-colors duration-300"
            >
              תנאי שימוש
            </Link>
          </div>
        </div>

        {/* Decorative */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className="w-8 h-px bg-border" />
          <span className="w-2 h-2 rounded-full bg-gold/50" />
          <span className="w-8 h-px bg-border" />
        </div>

        <p className="mt-6 text-secondary-foreground text-base font-sans font-thin">
          © 2026{" "}
          <a
            href="https://wa.me/972587950339"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:text-gold transition-colors duration-300 underline underline-offset-4 decoration-gold/40 hover:decoration-gold"
          >
            NZ web
          </a>{" "}
          כל הזכויות שמורות
        </p>
      </motion.div>
    </div>
  </footer>;
};