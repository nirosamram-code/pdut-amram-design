import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export const StickyCTA = () => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.6, ease: "easeOut" }}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-card/95 backdrop-blur-md border-t border-border shadow-elevated md:hidden"
    >
      <div className="flex gap-3">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/972529503393"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 bg-[#25D366] text-primary-foreground rounded-xl font-medium shadow-soft hover:shadow-card transition-all duration-300 active:scale-[0.98]"
        >
          <MessageCircle className="w-5 h-5" />
          <span>שלחי הודעה בווטסאפ</span>
        </a>
        
        {/* Phone Button */}
        <a
          href="tel:0529503393"
          className="flex items-center justify-center gap-2 py-3.5 px-5 bg-gradient-gold text-primary-foreground rounded-xl font-medium shadow-soft hover:shadow-card transition-all duration-300 active:scale-[0.98]"
        >
          <Phone className="w-5 h-5" />
          <span>חייגי עכשיו</span>
        </a>
      </div>
    </motion.div>
  );
};
