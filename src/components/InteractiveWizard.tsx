import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, BarChart2, ShieldAlert, Award, Calendar, CheckCircle } from 'lucide-react';
import { Button } from './Button';

interface InteractiveWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

type SectorType = 'logistics' | 'ecommerce' | 'retail' | 'saas' | 'finance';
type PainPointType = 'reports' | 'costs' | 'disjointed' | 'prediction';

export const InteractiveWizard: React.FC<InteractiveWizardProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  
  // Form State
  const [sector, setSector] = useState<SectorType | ''>('');
  const [size, setSize] = useState<'small' | 'medium' | 'enterprise' | ''>('');
  const [painPoint, setPainPoint] = useState<PainPointType | ''>('');
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Wizard configs
  const sectors = [
    { id: 'logistics', label: 'Logística & Transportes' },
    { id: 'ecommerce', label: 'E-commerce & Vendas Online' },
    { id: 'retail', label: 'Varejo Físico & Franquias' },
    { id: 'saas', label: 'Tecnologia & SaaS' },
    { id: 'finance', label: 'Serviços Financeiros' }
  ];

  const sizes = [
    { id: 'small', label: 'Até 50 colaboradores' },
    { id: 'medium', label: '50 a 250 colaboradores' },
    { id: 'enterprise', label: 'Mais de 250 colaboradores' }
  ];

  const painPoints = [
    { id: 'reports', label: 'Relatórios lentos e fechamentos demorados (dias de atraso)' },
    { id: 'costs', label: 'Custos operacionais elevados e vazamento de margem de lucro' },
    { id: 'disjointed', label: 'Dados espalhados em dezenas de sistemas/planilhas sem integração' },
    { id: 'prediction', label: 'Falta de previsibilidade de demanda, estoque ou faturamento futuro' }
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name || !contact.email || !contact.phone) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
    }, 1200);
  };

  const getRoiEstimate = () => {
    let baseSavings = 85000;
    let timeToRoi = "5 meses";
    let efficiencyBoost = "35%";

    if (size === 'medium') {
      baseSavings = 240000;
      timeToRoi = "4 meses";
    } else if (size === 'enterprise') {
      baseSavings = 650000;
      timeToRoi = "3 meses";
    }

    if (painPoint === 'costs') {
      efficiencyBoost = "42% de redução de desperdícios";
    } else if (painPoint === 'prediction') {
      efficiencyBoost = "28% de acurácia preditiva extra";
    } else if (painPoint === 'reports') {
      efficiencyBoost = "95% de tempo economizado em relatórios";
    }

    return {
      savings: baseSavings.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }),
      timeToRoi,
      efficiencyBoost
    };
  };

  const resetWizard = () => {
    setStep(1);
    setSector('');
    setSize('');
    setPainPoint('');
    setContact({ name: '', email: '', phone: '' });
  };

  const roi = getRoiEstimate();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { resetWizard(); onClose(); }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 30, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 z-10 text-white"
          >
            {/* Close Button */}
            <button 
              onClick={() => { resetWizard(); onClose(); }}
              className="absolute top-6 right-6 text-brand-light/40 hover:text-white transition-colors p-1 hover:bg-white/5 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Progress bar */}
            {step < 4 && (
              <div className="w-[80%] mx-auto bg-white/5 h-1.5 rounded-full mb-8 overflow-hidden">
                <div 
                  className="bg-brand-green h-full transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            )}

            {/* Step Content */}
            <div className="min-h-[350px] flex flex-col justify-between">
              
              {/* STEP 1: Setor & Tamanho */}
              {step === 1 && (
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-publica text-xl md:text-2xl font-semibold mb-6 tracking-wide text-brand-light uppercase">
                    1. Fale sobre sua empresa
                  </h3>
                  
                  <div className="mb-6">
                    <p className="font-inter text-sm text-brand-light/60 mb-3">Qual é o seu setor principal?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {sectors.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setSector(s.id as SectorType)}
                          className={`px-4 py-3 rounded-xl border text-left text-sm font-inter transition-all duration-200 ${
                            sector === s.id 
                              ? 'border-brand-green bg-brand-green/10 text-brand-green font-semibold shadow-[0_0_15px_rgba(127,238,100,0.1)]'
                              : 'border-white/5 bg-white/[0.02] text-brand-light/80 hover:bg-white/5 hover:border-white/15'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="font-inter text-sm text-brand-light/60 mb-3">Tamanho do time administrativo / operacional:</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      {sizes.map((sz) => (
                        <button
                          key={sz.id}
                          onClick={() => setSize(sz.id as 'small' | 'medium' | 'enterprise')}
                          className={`flex-1 px-4 py-3 rounded-xl border text-center text-sm font-inter transition-all duration-200 ${
                            size === sz.id 
                              ? 'border-brand-green bg-brand-green/10 text-brand-green font-semibold shadow-[0_0_15px_rgba(127,238,100,0.1)]'
                              : 'border-white/5 bg-white/[0.02] text-brand-light/80 hover:bg-white/5 hover:border-white/15'
                          }`}
                        >
                          {sz.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Dores do Negócio */}
              {step === 2 && (
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-publica text-xl md:text-2xl font-semibold mb-6 tracking-wide text-brand-light uppercase">
                    2. Qual é a principal dor hoje?
                  </h3>
                  <p className="font-inter text-sm text-brand-light/60 mb-4">Selecione o desafio analítico mais urgente para resolver:</p>
                  
                  <div className="flex flex-col gap-3">
                    {painPoints.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPainPoint(p.id as PainPointType)}
                        className={`px-5 py-4 rounded-xl border text-left text-sm font-inter transition-all duration-200 flex items-start gap-3 ${
                          painPoint === p.id 
                            ? 'border-brand-green bg-brand-green/10 text-brand-green font-semibold shadow-[0_0_15px_rgba(127,238,100,0.1)]'
                            : 'border-white/5 bg-white/[0.02] text-brand-light/80 hover:bg-white/5 hover:border-white/15'
                        }`}
                      >
                        <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${painPoint === p.id ? 'text-brand-green' : 'text-brand-light/30'}`} />
                        <span>{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Contact Information */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-center">
                  <h3 className="font-publica text-xl md:text-2xl font-semibold mb-3 tracking-wide text-brand-light uppercase">
                    3. Pronto para o Diagnóstico
                  </h3>
                  <p className="font-inter text-sm text-brand-light/60 mb-6">
                    Preencha seus dados para receber a simulação personalizada de ROI baseada no seu perfil.
                  </p>
                  
                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block text-xs font-publica text-brand-light/60 uppercase tracking-widest mb-1">Seu Nome</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Ex: Roberto Carlos"
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-brand-green focus:bg-white/[0.06] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-publica text-brand-light/60 uppercase tracking-widest mb-1">E-mail Corporativo</label>
                      <input 
                        required
                        type="email" 
                        placeholder="Ex: roberto@empresa.com"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-brand-green focus:bg-white/[0.06] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-publica text-brand-light/60 uppercase tracking-widest mb-1">WhatsApp / Telefone</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="Ex: (11) 99999-9999"
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-brand-green focus:bg-white/[0.06] transition-all"
                      />
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 4: Estimativa de ROI / Resultado */}
              {step === 4 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col justify-center items-center text-center p-2"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-brand-green" />
                  </div>

                  <h3 className="font-publica text-xl md:text-3xl font-bold mb-2 uppercase tracking-wide">
                    Diagnóstico Gerado!
                  </h3>
                  <p className="font-inter text-sm text-brand-light/70 max-w-md mb-8">
                    Olá, <strong className="text-white">{contact.name}</strong>. Com base nas respostas coletadas para o setor de <strong className="text-brand-green">{sectors.find(s => s.id === sector)?.label}</strong>, projetamos:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8">
                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col justify-center items-center">
                      <BarChart2 className="w-5 h-5 text-brand-green mb-2" />
                      <span className="font-publica text-xs text-brand-light/60 uppercase tracking-wider block mb-1">Retorno Anual Est.</span>
                      <span className="font-publica text-lg font-bold text-white tracking-tight">{roi.savings}</span>
                    </div>

                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col justify-center items-center">
                      <Award className="w-5 h-5 text-brand-green mb-2" />
                      <span className="font-publica text-xs text-brand-light/60 uppercase tracking-wider block mb-1">Melhoria de Performance</span>
                      <span className="font-publica text-sm font-bold text-brand-green text-center">{roi.efficiencyBoost}</span>
                    </div>

                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col justify-center items-center">
                      <Calendar className="w-5 h-5 text-brand-green mb-2" />
                      <span className="font-publica text-xs text-brand-light/60 uppercase tracking-wider block mb-1">Payback Estimado</span>
                      <span className="font-publica text-lg font-bold text-white tracking-tight">{roi.timeToRoi}</span>
                    </div>
                  </div>

                  <p className="font-inter text-xs text-brand-light/50 max-w-sm mb-6 leading-relaxed">
                    *Esta estimativa é preliminar baseada em casos históricos similares. Um relatório detalhado em PDF foi enviado para o email {contact.email}.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                    <Button 
                      className="bg-brand-green text-black"
                      onClick={() => window.open('https://calendly.com/', '_blank')}
                    >
                      Agendar Consultoria Grátis
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => { resetWizard(); onClose(); }}
                    >
                      Fechar Diagnóstico
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Navigation controls (Only for steps 1, 2, 3) */}
              {step < 4 && (
                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-6">
                  <button
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`font-publica text-xs uppercase tracking-widest text-brand-light/40 hover:text-white transition-colors ${
                      step === 1 ? 'pointer-events-none opacity-20' : ''
                    }`}
                  >
                    Voltar
                  </button>
                  
                  {step < 3 ? (
                    <button
                      onClick={handleNext}
                      disabled={(step === 1 && (!sector || !size)) || (step === 2 && !painPoint)}
                      className={`font-publica text-xs uppercase tracking-widest text-brand-green flex items-center gap-2 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none`}
                    >
                      <span>Avançar</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      onClick={handleSubmit}
                      disabled={isSubmitting || !contact.name || !contact.email || !contact.phone}
                      className="font-publica text-xs uppercase tracking-widest text-brand-green hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                    >
                      {isSubmitting ? 'Simulando...' : 'Ver Diagnóstico'}
                    </button>
                  )}
                </div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
