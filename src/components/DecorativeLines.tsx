import { motion } from "framer-motion";

export const DecorativeLines = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Abstract Line Art - Eyebrow-inspired curves */}
      <svg
        className="absolute top-1/4 -right-20 w-[400px] h-[300px] opacity-20"
        viewBox="0 0 400 300"
        fill="none"
      >
        <motion.path
          d="M50 150 Q150 50 250 100 T400 80"
          stroke="hsl(var(--gold-shimmer))"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M30 180 Q130 90 230 130 T400 120"
          stroke="hsl(var(--gold-shimmer))"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
        />
      </svg>
      
      <svg
        className="absolute bottom-1/4 -left-20 w-[350px] h-[250px] opacity-15 rotate-180"
        viewBox="0 0 400 300"
        fill="none"
      >
        <motion.path
          d="M50 150 Q150 50 250 100 T400 80"
          stroke="hsl(var(--gold-shimmer))"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
        />
      </svg>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" 
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
    </div>
  );
};
