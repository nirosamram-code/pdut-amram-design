import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PriceCardProps {
  title: string;
  price: number;
  index: number;
  selected?: boolean;
  onClick?: () => void;
}

export const PriceCard = ({ title, price, index, selected, onClick }: PriceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
      onClick={onClick}
      className={cn(
        "group relative rounded-2xl p-5 cursor-pointer transition-all duration-300 border-2",
        selected
          ? "bg-gold/10 border-gold shadow-card"
          : "bg-card border-border hover:border-gold/30 hover:shadow-soft"
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className={cn(
          "text-lg font-medium transition-colors",
          selected ? "text-gold" : "text-foreground"
        )}>
          {title}
        </h3>
        
        <div className="flex items-baseline gap-1 shrink-0">
          <span className="text-2xl font-semibold text-gold">{price}</span>
          <span className="text-sm text-muted-foreground">₪</span>
        </div>
      </div>
    </motion.div>
  );
};
