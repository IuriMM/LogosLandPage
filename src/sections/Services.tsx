import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Brain, Database, GraduationCap, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  bullets: string[];
  glow: string;
}

export const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      icon: <BarChart3 className="w-8 h-8 text-brand-green" />,
      title: "Business Intelligence",
      desc: "Automação total de relatórios. Transformamos dados dispersos em painéis de gestão visualmente incríveis, atualizados em tempo real.",
      bullets: ["Painéis Interativos (Power BI, Tableau, Looker)", "Relatórios Automatizados", "Monitoramento de KPIs operacionais"],
      glow: "rgba(127, 238, 100, 0.15)"
    },
    {
      icon: <Brain className="w-8 h-8 text-brand-green" />,
      title: "Modelagem Preditiva & IA",
      desc: "Preveja o amanhã. Usamos modelos de Machine Learning aplicados para antecipar a demanda de vendas, churn de clientes e riscos operacionais.",
      bullets: ["Previsão de Demanda e Faturamento", "Prevenção de Perda de Clientes (Churn)", "Algoritmos Personalizados"],
      glow: "rgba(200, 249, 182, 0.15)"
    },
    {
      icon: <Database className="w-8 h-8 text-brand-green" />,
      title: "Engenharia de Dados",
      desc: "Infraestrutura robusta. Desenvolvemos e gerenciamos Data Lakes estruturados e pipelines de ETL estáveis e seguros para armazenar informações vitais.",
      bullets: ["Data Pipelines e ETL/ELT", "Modelagem e Arquitetura de Data Lakes", "Segurança em conformidade com a LGPD"],
      glow: "rgba(255, 255, 255, 0.1)"
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-brand-green" />,
      title: "Cultura Data-Driven",
      desc: "Capacitação consultiva. Auxiliamos sua equipe a adotar uma mentalidade orientada a dados, da tomada de decisão diária ao planejamento estratégico.",
      bullets: ["Consultoria C-Level dedicada", "Workshops práticos de Analytics", "Desenho de Governança de Dados"],
      glow: "rgba(127, 238, 100, 0.15)"
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#030303] relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-green/2 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        
        <SectionHeader 
          title="Nossos Serviços" 
          subtitle="Ajudamos corporações de médio e grande porte a estruturar seus ativos de dados para obter eficiência máxima."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <GlassCard
              key={idx}
              glowColor={service.glow}
              className="group border-white/5 hover:border-brand-green/20"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Icon Container with subtle animation */}
                  <motion.div 
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:border-brand-green/30 group-hover:bg-brand-green/5"
                  >
                    {service.icon}
                  </motion.div>

                  <h3 className="font-publica text-xl font-bold text-white uppercase tracking-wider mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="font-inter font-light text-brand-light/75 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Bullets & Action Link */}
                <div>
                  <div className="border-t border-white/5 pt-4 mb-6">
                    <ul className="flex flex-col gap-2">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="font-inter text-xs text-brand-light/50 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a 
                    href="#home" 
                    className="font-publica text-[10px] text-brand-green font-semibold tracking-wider uppercase flex items-center gap-1 hover:text-white transition-colors group-hover:translate-x-1 duration-300"
                  >
                    <span>Saiba mais</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};
