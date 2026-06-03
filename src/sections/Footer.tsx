import React, { useState } from 'react';
import { ArrowUp, Mail, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030303] pt-24 pb-12 border-t border-white/5 relative">
      
      {/* Scroll to top button */}
      <button 
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-brand-green hover:text-white hover:border-brand-green hover:shadow-[0_0_15px_rgba(127,238,100,0.3)] transition-all duration-300"
        title="Voltar ao topo"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Main info column */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div>
              <h3 className="font-publica font-bold text-2xl text-white tracking-[2px] mb-2">
                Logos <span className="text-brand-green">Analytics</span>
              </h3>
              <p className="font-inter text-xs text-brand-light/50 max-w-sm">
                Traduzindo dados de alta complexidade em inteligência acionável e lucro financeiro estruturado.
              </p>
            </div>
            
            <div className="flex flex-col gap-2 font-inter text-sm text-brand-light/60">
              <a 
                href="mailto:logosanalytics@gmail.com" 
                className="flex items-center gap-2 hover:text-brand-green transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-brand-green" />
                <span>logosanalytics@gmail.com</span>
              </a>
              <p className="text-xs">São Paulo — SP, Brasil</p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-brand-light/60 hover:text-brand-green hover:border-brand-green/30 hover:bg-brand-green/5 transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-brand-light/60 hover:text-brand-green hover:border-brand-green/30 hover:bg-brand-green/5 transition-all"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Nav links columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4 font-publica text-xs uppercase tracking-wider text-brand-light/60">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] text-white font-bold tracking-[3px] mb-1">Navegação</span>
              <a href="#home" className="hover:text-brand-green transition-colors">Home</a>
              <a href="#about" className="hover:text-brand-green transition-colors">Sobre Nós</a>
              <a href="#services" className="hover:text-brand-green transition-colors">Serviços</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] text-white font-bold tracking-[3px] mb-1">Empresa</span>
              <a href="#testimonials" className="hover:text-brand-green transition-colors">Cases</a>
              <a href="#faq" className="hover:text-brand-green transition-colors">Dúvidas</a>
              <a href="#home" className="hover:text-brand-green transition-colors">Agendamento</a>
            </div>
          </div>

          {/* Newsletter subscription columns */}
          <div className="md:col-span-3">
            <span className="font-publica text-[10px] text-white font-bold uppercase tracking-[3px] block mb-3">Newsletter</span>
            <p className="font-inter text-xs text-brand-light/50 leading-relaxed mb-4">
              Receba estudos de caso exclusivos e insights analíticos quinzenais sobre o mercado corporativo.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                required
                placeholder="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                className="flex-1 bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 text-white font-inter text-xs focus:outline-none focus:border-brand-green focus:bg-white/[0.06] transition-all disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={subscribed}
                className="w-10 h-10 shrink-0 bg-brand-green hover:bg-[#a1f78c] rounded-xl flex items-center justify-center text-black font-semibold transition-colors disabled:bg-white/10 disabled:text-brand-light/30"
              >
                {subscribed ? <span className="text-[10px] font-publica">OK</span> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-brand-light/40 font-inter text-[10px]">
          <p>© {new Date().getFullYear()} Logos Analytics. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#home" className="hover:text-white transition-colors">Políticas de Privacidade</a>
            <a href="#home" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
