import { motion } from "framer-motion";
import { DecorativeLines } from "./DecorativeLines";
import heroBackground from "@/assets/hero-background.jpg";
export const Hero = () => {
  return <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${heroBackground})`
    }} />
      {/* Soft overlay for text readability */}
      <div className="absolute inset-0 bg-background/30" />
      
      {/* Decorative Elements */}
      <DecorativeLines />
      
      {/* Floating Gold Circles */}
      <motion.div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gold/10 blur-2xl" animate={{
      y: [0, -20, 0],
      opacity: [0.3, 0.5, 0.3]
    }} transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }} />
      <motion.div className="absolute bottom-32 right-10 w-48 h-48 rounded-full bg-gold/10 blur-3xl" animate={{
      y: [0, 15, 0],
      opacity: [0.2, 0.4, 0.2]
    }} transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1
    }} />
      
      <div className="container relative z-10 text-center px-6">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: "easeOut"
      }}>
          {/* Experience Badge */}
          
          
          {/* Main Headline */}
          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.5,
          duration: 0.8
        }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-foreground mb-6 leading-tight">פדות
            <span className="block text-gradient-gold font-medium mt-2">מעצבת גבות</span>
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.7,
          duration: 0.8
        }} className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto mb-10 font-light">פדות עמרם - מעצבת לגבות וטיפוח הפנים.
ראש העין עליית הנוער 27</motion.p>
          
          {/* CTA Button */}
          <motion.a href="#prices" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.9,
          duration: 0.8
        }} className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground rounded-full font-medium shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
            לרשימת השירותים
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
      
      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>;
};
