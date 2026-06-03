import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  className
}) => {
  return (
    <div className={`text-center mb-16 px-4 flex flex-col items-center ${className || ''}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-3"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-brand-green" />
        <span className="font-publica text-xs font-semibold text-brand-green tracking-[6px] uppercase">
          LOGOS ANALYTICS
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-brand-green" />
      </motion.div>

      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="font-publica text-3xl md:text-5xl text-white uppercase tracking-[8px] font-bold leading-tight max-w-4xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-inter font-light text-brand-light/60 max-w-2xl mx-auto mt-4 text-sm md:text-base leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
