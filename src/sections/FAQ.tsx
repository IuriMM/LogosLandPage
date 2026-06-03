import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Button } from '../components/Button';

interface FAQProps {
  onOpenWizard: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onOpenWizard }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const questions = [
    { 
      q: 'Como é realizado o trabalho da Logos?', 
      a: 'Nosso processo é consultivo e estruturado em 3 fases: Diagnóstico inicial (onde mapeamos suas fontes e qualidade dos dados), Engenharia e Integração (onde estruturamos o banco e criamos as conexões estáveis), e Inteligência Visual/Preditiva (onde entregamos os painéis dinâmicos e modelos de IA). Acompanhamos a equipe no aculturamento.' 
    },
    { 
      q: 'Análise de dados realmente funciona para qualquer segmento?', 
      a: 'Sim. Independentemente de ser varejo, indústria ou serviços, toda decisão empresarial se apoia em premissas financeiras ou de volume. Traduzir essas premissas em dados auditáveis reduz sensivelmente a margem de erro, blindando a diretoria com base estatística.' 
    },
    { 
      q: 'Qual é o tempo médio de retorno do investimento (ROI)?', 
      a: 'Embora dependa do volume operacional da corporação, a maior parte dos nossos clientes recupera o investimento do projeto de consultoria entre 4 a 6 meses. Isso ocorre pela automação de relatórios (economia de tempo) e identificação de desperdícios financeiros ocultos.' 
    },
    { 
      q: 'Como sei se a minha empresa está madura para contratar a Logos?', 
      a: 'Se você já gera algum dado (notas fiscais, cadastros de clientes, fluxo de caixa) mas se sente "cego" ou perde horas cruzando planilhas no Excel para entender a real margem de lucro do mês, sua empresa está no momento perfeito para dar este passo rumo à maturidade analítica.' 
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#030303] relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-brand-green/2 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <SectionHeader 
          title="F.A.Q" 
          subtitle="Esclareça suas principais dúvidas sobre o nosso modelo de consultoria e ferramentas analíticas."
        />

        <div className="flex flex-col gap-4">
          {questions.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-green/10"
            >
              <button 
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <div className="flex items-center gap-3 pr-4">
                  <HelpCircle className={`w-5 h-5 shrink-0 ${openIndex === idx ? 'text-brand-green' : 'text-brand-light/30'}`} />
                  <span className="font-publica font-medium text-sm md:text-base text-white tracking-wide">{item.q}</span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown className={`w-5 h-5 ${openIndex === idx ? 'text-brand-green' : 'text-brand-light/40'}`} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-1 border-t border-white/5">
                      <p className="text-brand-light/70 font-inter text-xs md:text-sm leading-relaxed pt-3">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CTA block in FAQ */}
        <div className="flex flex-col items-center justify-center gap-4 mt-20 text-center">
          <p className="font-inter text-xs text-brand-light/40 uppercase tracking-[4px] mb-2">Quer testar sua maturidade de dados?</p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button onClick={onOpenWizard}>Iniciar Diagnóstico</Button>
            <Button variant="outline" onClick={() => window.open('https://wa.me/5511999999999', '_blank')}>Falar com Consultor</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
