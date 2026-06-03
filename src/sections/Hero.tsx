import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileBarChart2 } from 'lucide-react';
import { Button } from '../components/Button';

interface HeroProps {
  onOpenWizard: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWizard }) => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 px-4">
      {/* Background Video */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      >
        <source src="/res/bg_Logos_Analytics.mp4" type="video/mp4" />
      </video>
      
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/40 via-transparent to-[#030303]" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#030303]/30 to-[#030303]" />

      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
        {/* Trust pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-green/20 bg-brand-green/5 text-brand-green font-publica text-[10px] uppercase tracking-[3px] mb-8"
        >
          <FileBarChart2 className="w-3.5 h-3.5" />
          <span>Consultoria baseada em inteligência artificial</span>
        </motion.div>

        {/* Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-publica font-bold text-4xl sm:text-5xl md:text-7xl leading-[1.1] mb-8 uppercase tracking-[1px]"
        >
          <span className="text-brand-light">Traduzimos números</span>
          <br className="hidden sm:inline" />
          <span className="text-white"> complexos em </span>
          <span className="bg-gradient-to-r from-brand-green to-brand-light bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(127,238,100,0.2)]">
            decisões lucrativas
          </span>
        </motion.h1>

        {/* Paragraph Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-inter font-light text-brand-light/75 text-sm sm:text-base md:text-lg max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Dados sem contexto são apenas ruído. Nossa missão é <span className="text-brand-green font-semibold">arquitetar soluções</span> de inteligência. Somos <span className="text-brand-green font-semibold">parceiros estratégicos</span> que preveem tendências e <span className="text-brand-green font-semibold">blindam o seu negócio</span> contra incertezas do mercado.
        </motion.p>

        {/* Call to action buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Button 
            onClick={onOpenWizard}
            className="w-full sm:w-auto bg-brand-green text-black"
          >
            Orçamento Grátis
          </Button>
          <Button 
            variant="outline" 
            onClick={scrollToAbout}
            className="w-full sm:w-auto"
          >
            Conheça Mais
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          whileHover={{ opacity: 1, y: 4 }}
          transition={{ delay: 0.8 }}
          onClick={scrollToAbout}
          className="absolute bottom-6 flex flex-col items-center gap-1.5 text-brand-light/40 font-publica text-[9px] uppercase tracking-[4px]"
        >
          <span>Deslizar</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
};
