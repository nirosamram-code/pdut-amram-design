import { motion } from "framer-motion";
import { LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export const Header = () => {
  return <motion.header initial={{
    opacity: 0,
    y: -20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.6
  }} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
    <div className="container flex items-center justify-between h-16 px-6">
      {/* Logo/Name */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="פדות עמרם - עיצוב גבות" className="h-10 w-10 rounded-full object-cover border-2 border-gold/30" />
        <div>
          <h1 className="text-sm font-semibold text-foreground">פדות</h1>
          <p className="text-[10px] text-muted-foreground -mt-0.5">מעצבת גבות</p>
        </div>
      </div>

      {/* Nav Actions */}
      <div className="flex items-center gap-3">
        <a href="#prices" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gold hover:text-foreground border border-gold/30 hover:border-gold rounded-full transition-all duration-300">
          מחירון
        </a>
        <Link
          to="/admin/login"
          className="inline-flex items-center justify-center w-9 h-9 text-gold/60 hover:text-gold border border-transparent hover:border-gold/30 rounded-full transition-all duration-300"
          title="כניסת מנהלת"
        >
          <LogIn className="w-4 h-4" />
        </Link>
      </div>
    </div>
  </motion.header>;
};