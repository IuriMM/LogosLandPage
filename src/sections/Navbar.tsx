import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '../utils/cn';

interface NavbarProps {
  onOpenWizard: () => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Sobre' },
  { id: 'services', label: 'Serviços' },
  { id: 'testimonials', label: 'Depoimentos' },
  { id: 'faq', label: 'F.A.Q' }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenWizard }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Simple active link checking
      const scrollPos = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={cn(
      "fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-40 transition-all duration-500 rounded-full border",
      scrolled 
        ? "bg-brand-dark/70 backdrop-blur-lg border-white/10 py-3 px-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
        : "bg-white/[0.04] backdrop-blur-sm border-white/5 py-4 px-8"
    )}>
      <div className="flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-publica font-semibold text-lg md:text-xl tracking-wider select-none flex items-center gap-1.5"
        >
          <span className="text-brand-green">Logos</span>
          <span className="text-brand-light font-light">Analytics</span>
        </a>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-publica text-xs font-medium uppercase tracking-[2px]">
          {navItems.map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`} 
              onClick={(e) => handleNavClick(e, item.id)}
              className={cn(
                "transition-colors duration-300 relative py-1",
                activeSection === item.id 
                  ? "text-brand-green font-semibold" 
                  : "text-brand-light/60 hover:text-brand-light"
              )}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span 
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-green rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenWizard}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-brand-green/30 font-publica font-medium text-[10px] tracking-widest text-brand-green bg-brand-green/5 hover:bg-brand-green hover:text-black hover:shadow-[0_0_15px_rgba(127,238,100,0.3)] transition-all duration-300 uppercase"
          >
            <span>Diagnóstico</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger toggle */}
        <button 
          className="md:hidden text-brand-light/80 hover:text-brand-green p-1 transition-colors" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-brand-dark/95 border border-white/10 mt-4 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-5 p-6 font-publica text-sm uppercase tracking-[3px] items-center">
              {navItems.map((item) => (
                <a 
                  key={item.id} 
                  href={`#${item.id}`} 
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={cn(
                    "w-full text-center py-2 rounded-xl transition-colors",
                    activeSection === item.id 
                      ? "text-brand-green bg-brand-green/5 font-semibold" 
                      : "text-brand-light/60 hover:text-brand-light"
                  )}
                >
                  {item.label}
                </a>
              ))}
              
              <button
                onClick={() => { setIsOpen(false); onOpenWizard(); }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-brand-green text-black font-publica font-semibold text-xs tracking-widest uppercase transition-transform active:scale-95 mt-2"
              >
                <span>Orçamento Grátis</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
