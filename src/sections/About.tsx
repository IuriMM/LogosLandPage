import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { InteractiveChart } from '../components/InteractiveChart';
import { DataFlowAnimation } from '../components/DataFlowAnimation';

interface TabItem {
  label: string;
  title: string;
  content: string;
}

// Custom Counter Hook / Sub-component for numbers
const Counter: React.FC<{ value: number; suffix?: string; label: string }> = ({ value, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalDuration = 1500; // ms
    const incrementTime = Math.max(Math.floor(totalDuration / end), 20);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div ref={elementRef} className="flex flex-col items-center p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
      <span className="font-publica text-3xl font-extrabold text-brand-green tracking-tight">
        {count}{suffix}
      </span>
      <span className="font-inter text-[10px] text-brand-light/60 uppercase tracking-widest mt-1 text-center">
        {label}
      </span>
    </div>
  );
};

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const tabs: TabItem[] = [
    { 
      label: 'sobre nós', 
      title: 'Decisões orientadas por fatos, não intuições.',
      content: 'A Logos Analytics é uma boutique de inteligência estratégica especializada em desenhar estruturas analíticas de alto nível. Unimos estatística profunda, tecnologia de ponta e conhecimento de negócios para destravar fontes de receita ocultas.' 
    },
    { 
      label: 'métricas', 
      title: 'Indicadores que geram lucros mensuráveis.',
      content: 'Apoiamos empresas a definirem seus KPIs norteadores. Deixamos de lado as métricas de vaidade e nos concentramos naquelas que impactam diretamente o EBITDA e a retenção de clientes.' 
    },
    { 
      label: 'resultados', 
      title: 'Retorno financeiro validado.',
      content: 'Nossa cultura focada em eficiência gera retorno palpável rápido. Mais de 80% de nossos clientes obtêm o payback integral da consultoria nos primeiros 4 meses pós-implementação dos dashboards e automações preditivas.' 
    },
    { 
      label: 'ideais', 
      title: 'Tecnologia preditiva a serviço do amanhã.',
      content: 'Acreditamos que empresas líderes não reagem ao mercado: elas o antecipam. Implementamos uma mentalidade genuinamente orientada a dados em todos os níveis hierárquicos, do operacional à diretoria C-Level.' 
    }
  ];

  // Map scroll progress to active tab index
  const activeTab = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 0, 1, 2, 3]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    return activeTab.on("change", (latest: number) => {
      setIndex(Math.min(Math.floor(latest), tabs.length - 1));
    });
  }, [activeTab, tabs.length]);

  // Click handler to scroll to corresponding tab percentage
  const handleTabClick = (idx: number) => {
    const element = containerRef.current;
    if (!element) return;
    
    const elementTop = element.offsetTop;
    const elementHeight = element.scrollHeight;
    const viewportHeight = window.innerHeight;
    
    // Calculate targeted scroll position
    // We map [0, 1, 2, 3] to points along the scroll range [0, 0.25, 0.5, 0.85] (scaling out slightly for the final tab scroll bound)
    const ratio = idx === 0 ? 0 : idx === 1 ? 0.28 : idx === 2 ? 0.55 : 0.88;
    const targetScroll = elementTop + ratio * (elementHeight - viewportHeight);
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <section ref={containerRef} id="about" className="relative h-[300vh] bg-[#030303]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Background Radial Glow */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-6xl w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Tab Selectors */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="mb-2">
                <span className="font-publica text-[10px] text-brand-green font-semibold tracking-[4px] uppercase block mb-1">SOBRE O GRUPO</span>
                <h3 className="font-publica text-2xl md:text-3xl text-white uppercase tracking-wider font-bold">Nossa Metodologia</h3>
              </div>

              <div className="flex flex-col gap-3 relative">
                {/* Scroll Indicator Line */}
                <div className="absolute left-[5px] top-0 bottom-0 w-0.5 bg-white/5" />
                
                {/* Animated active bar */}
                <motion.div 
                  className="absolute left-[5px] w-0.5 bg-brand-green"
                  style={{
                    top: `${(index / tabs.length) * 100}%`,
                    height: `${100 / tabs.length}%`
                  }}
                  layout
                />

                {tabs.map((tab, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => handleTabClick(idx)}
                    className="flex items-center gap-6 py-2 px-4 border border-transparent rounded-r-xl text-left hover:bg-white/[0.02] transition-colors focus:outline-none group relative pl-6"
                  >
                    <motion.div 
                      animate={{ 
                        scale: index === idx ? 1.3 : 1,
                        backgroundColor: index === idx ? "#7fee64" : "rgba(200, 249, 182, 0.15)"
                      }}
                      className="w-2.5 h-2.5 rounded-full absolute left-0" 
                    />
                    
                    <motion.span 
                      animate={{ 
                        color: index === idx ? "#c8f9b6" : "rgba(200,249,182,0.35)",
                        x: index === idx ? 4 : 0
                      }}
                      className="font-publica font-semibold text-lg md:text-xl uppercase tracking-widest transition-colors"
                    >
                      {tab.label}
                    </motion.span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Tab Content Card */}
            <div className="lg:col-span-7 h-[420px] md:h-[460px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl h-full flex flex-col justify-between shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 blur-3xl pointer-events-none" />

                  <div>
                    <h4 className="font-publica font-semibold text-white text-lg md:text-xl mb-4 uppercase tracking-wide border-b border-white/5 pb-3">
                      {tabs[index].title}
                    </h4>
                    <p className="font-inter font-light text-brand-light/80 text-sm md:text-base leading-relaxed">
                      {tabs[index].content}
                    </p>
                  </div>

                  {/* Render Chart or Stats based on Tab Index */}
                  <div className="mt-6 flex-1 flex flex-col justify-end min-h-0">
                    {index === 0 && (
                      <div className="relative h-full min-h-[160px] flex items-center justify-center overflow-hidden bg-brand-dark/40 border border-white/5 rounded-2xl p-4">
                        <DataFlowAnimation />
                      </div>
                    )}

                    {index === 1 && (
                      <InteractiveChart />
                    )}

                    {index === 2 && (
                      <div className="grid grid-cols-3 gap-3 md:gap-4">
                        <Counter value={80} suffix="%" label="Payback < 4 meses" />
                        <Counter value={120} suffix="+" label="Dashboards Ativos" />
                        <Counter value={45} suffix="%" label="Redução de Custo Méd." />
                      </div>
                    )}

                    {index === 3 && (
                      <div className="p-4 bg-brand-green/5 border border-brand-green/10 rounded-2xl flex flex-col justify-center">
                        <span className="font-publica text-xs text-brand-green font-semibold tracking-wider block mb-1">PROJETO IA 2026</span>
                        <p className="font-inter text-xs text-brand-light/70 leading-relaxed">
                          "Integrando previsões preditivas do comportamento do consumidor diretamente na sua cadeia produtiva para evitar custos por superprodução ou falta de estoque."
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
