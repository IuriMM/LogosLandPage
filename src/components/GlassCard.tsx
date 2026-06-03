import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(127, 238, 100, 0.15)"
  hoverScale?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  glowColor = "rgba(127, 238, 100, 0.08)",
  hoverScale = true
}) => {
  return (
    <motion.div
      whileHover={hoverScale ? { y: -6, scale: 1.01 } : {}}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 overflow-hidden transition-shadow duration-300",
        className
      )}
      style={{
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)"
      }}
    >
      {/* Decorative Radial Ambient Glow inside the card */}
      <div 
        className="absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[60px] pointer-events-none opacity-40 transition-opacity duration-300 group-hover:opacity-80"
        style={{ backgroundColor: glowColor }}
      />
      
      {/* Hover border glow border effect */}
      <div className="absolute inset-0 border border-brand-green/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
