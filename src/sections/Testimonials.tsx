import React from 'react';
import { Quote } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';

interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  text: string;
  avatarSeed: string; // Used to generate or display an abstract aesthetic avatar
}

export const Testimonials: React.FC = () => {
  const reviews: TestimonialItem[] = [
    { 
      name: 'Ricardo Menezes', 
      role: 'Diretor de Operações',
      company: 'Translog Logística',
      text: 'A Logos transformou completamente nossa operação de transportes. Antes, levávamos 3 dias inteiros para consolidar e fechar o relatório mensal de eficiência operacional; hoje, temos os números precisos em tempo real em um painel interativo.',
      avatarSeed: 'RM'
    },
    { 
      name: 'Beatriz Cavalcanti', 
      role: 'CEO & Fundadora',
      company: 'TechFin Solutions',
      text: 'O grande diferencial da Logos é falar a língua do negócio, não apenas o código técnico. A implementação da cultura data-driven que eles lideraram em nossa empresa foi o real divisor de águas para aumentarmos nossa margem bruta em 8%.',
      avatarSeed: 'BC'
    },
    { 
      name: 'Rodrigo Fontes', 
      role: 'VP de Planejamento e Demanda',
      company: 'Grupo Varejo Sul',
      text: 'Os modelos preditivos construídos pela equipe de IA da Logos reduziram nossa ruptura de estoque em 32% logo no primeiro trimestre. A assertividade estatística das previsões de compras e sazonalidade é impressionante.',
      avatarSeed: 'RF'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#030303] relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-light/3 blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <SectionHeader 
          title="Casos de Sucesso" 
          subtitle="O que dizem os tomadores de decisão de corporações parceiras da Logos Analytics."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((rev, idx) => (
            <GlassCard 
              key={idx}
              className="border-white/5 hover:border-brand-green/20 flex flex-col justify-between h-full relative"
              glowColor="rgba(200, 249, 182, 0.08)"
            >
              {/* Quote Mark Icon */}
              <Quote className="absolute top-4 right-6 w-10 h-10 text-brand-green/10 pointer-events-none" />

              <div className="flex flex-col h-full justify-between">
                <p className="font-inter font-light text-brand-light/90 text-sm leading-relaxed italic mb-8 relative z-10">
                  "{rev.text}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-4">
                  {/* Abstract Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-green/20 to-brand-light/30 border border-brand-green/30 flex items-center justify-center font-publica font-semibold text-xs text-brand-green select-none shrink-0">
                    {rev.avatarSeed}
                  </div>
                  <div>
                    <h4 className="font-publica font-semibold text-white text-sm tracking-wide">{rev.name}</h4>
                    <p className="font-inter text-[10px] text-brand-green/70 font-medium uppercase tracking-wider">
                      {rev.role} — <span className="text-brand-light/40 font-normal normal-case">{rev.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
