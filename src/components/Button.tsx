import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../utils/cn';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'outline' | 'ghost';
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className,
  ...props
}) => {
  const baseStyles = "relative px-8 py-3 rounded-full font-publica font-medium tracking-[2px] text-xs md:text-sm uppercase transition-all duration-300 overflow-hidden outline-none";
  
  const variants = {
    primary: "bg-brand-green text-black hover:bg-[#a1f78c] hover:shadow-[0_0_20px_rgba(127,238,100,0.5)] border border-brand-green/10",
    outline: "border border-brand-light/40 text-brand-light hover:border-brand-green hover:text-brand-green hover:shadow-[0_0_15px_rgba(200,249,182,0.15)] bg-brand-dark/40 backdrop-blur-sm",
    ghost: "text-brand-light/70 hover:text-brand-green hover:bg-white/5"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {/* Light sweep effect on hover */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

