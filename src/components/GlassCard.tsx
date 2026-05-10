import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function GlassCard({ children, className = "", delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className={`relative overflow-hidden rounded-[40px] border border-white/50 bg-white/30 backdrop-blur-2xl shadow-2xl ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
