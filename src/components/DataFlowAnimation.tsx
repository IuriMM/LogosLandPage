import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sigma, Cpu, Briefcase, TrendingUp, Zap, Target } from 'lucide-react';

interface NodeItem {
  id: string;
  x: number;
  y: number;
  label: string;
  icon: React.ComponentType<any>;
  color: string;
  glowColor: string;
  description: string;
}

export const DataFlowAnimation: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Left (input) and Right (output) nodes
  const leftNodes: NodeItem[] = [
    {
      id: 'stat',
      x: 50,
      y: 35,
      label: 'Estatística',
      icon: Sigma,
      color: '#7fee64',
      glowColor: 'rgba(127, 238, 100, 0.4)',
      description: 'Modelagem matemática profunda e estatística bayesiana para eliminar suposições.'
    },
    {
      id: 'tech',
      x: 50,
      y: 90,
      label: 'Tecnologia',
      icon: Cpu,
      color: '#c8f9b6',
      glowColor: 'rgba(200, 249, 182, 0.4)',
      description: 'Arquiteturas de dados modernas escaláveis e infraestrutura de dados moderna (ETL/IA).'
    },
    {
      id: 'biz',
      x: 50,
      y: 145,
      label: 'Negócios',
      icon: Briefcase,
      color: '#4ade80',
      glowColor: 'rgba(74, 222, 128, 0.4)',
      description: 'Visão pragmática focada em KPIs de negócio que impactam diretamente a margem operacional.'
    }
  ];

  const rightNodes: NodeItem[] = [
    {
      id: 'rev',
      x: 450,
      y: 35,
      label: 'Faturamento',
      icon: TrendingUp,
      color: '#7fee64',
      glowColor: 'rgba(127, 238, 100, 0.4)',
      description: 'Descoberta de canais de receita adicionais e precificação inteligente orientada a demanda.'
    },
    {
      id: 'eff',
      x: 450,
      y: 90,
      label: 'Eficiência',
      icon: Zap,
      color: '#c8f9b6',
      glowColor: 'rgba(200, 249, 182, 0.4)',
      description: 'Redução drástica do trabalho manual redundante por meio de fluxos automatizados e dashboards.'
    },
    {
      id: 'dec',
      x: 450,
      y: 145,
      label: 'Decisões',
      icon: Target,
      color: '#4ade80',
      glowColor: 'rgba(74, 222, 128, 0.4)',
      description: 'Cultura analítica real (data-driven) descentralizada em todos os níveis corporativos.'
    }
  ];

  const centerNode = {
    x: 250,
    y: 90,
    label: 'Logos Engine',
    color: '#7fee64'
  };

  // Paths mapping: Left nodes to Center, and Center to Right nodes
  const paths = [
    { from: leftNodes[0], to: centerNode, d: `M 50 35 Q 150 35, 250 90` },
    { from: leftNodes[1], to: centerNode, d: `M 50 90 L 250 90` },
    { from: leftNodes[2], to: centerNode, d: `M 50 145 Q 150 145, 250 90` },
    { from: centerNode, to: rightNodes[0], d: `M 250 90 Q 350 35, 450 35` },
    { from: centerNode, to: rightNodes[1], d: `M 250 90 L 450 90` },
    { from: centerNode, to: rightNodes[2], d: `M 250 90 Q 350 145, 450 145` }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between">
      
      {/* Interactive Node Description Box (replaces static look with dynamic insight) */}
      <div className="mb-4 min-h-[44px] flex items-center justify-between bg-white/[0.01] border border-white/5 rounded-xl px-4 py-2 text-left transition-all duration-300">
        <div>
          <span className="font-publica text-[9px] text-brand-green font-semibold tracking-wider block uppercase mb-0.5">
            {hoveredNode 
              ? [...leftNodes, ...rightNodes].find(n => n.id === hoveredNode)?.label 
              : 'Clique ou passe o mouse nos componentes'}
          </span>
          <p className="font-inter text-[11px] text-brand-light/75 leading-relaxed max-w-[85%]">
            {hoveredNode 
              ? [...leftNodes, ...rightNodes].find(n => n.id === hoveredNode)?.description 
              : 'A Logos conecta estatística, infraestrutura tecnológica e negócios para guiar sua empresa ao crescimento preditivo.'}
          </p>
        </div>
        <div className="text-[10px] font-publica text-brand-light/30 uppercase tracking-widest shrink-0 pl-2">
          {hoveredNode ? 'Metodologia' : 'Interativo'}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[6.8/2.1] select-none">
        <svg viewBox="-90 -15 680 210" className="w-full h-full overflow-visible">
          <defs>
            {/* Gradients */}
            <linearGradient id="leftToCenter" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#7fee64" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="centerToRight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7fee64" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c8f9b6" stopOpacity="0.2" />
            </linearGradient>
            
            {/* Filter for Glow */}
            <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Paths */}
          {paths.map((p, idx) => (
            <path
              key={`bg-${idx}`}
              d={p.d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.04)"
              strokeWidth="2"
            />
          ))}

          {/* Flowing animated lines (dash offset animation) */}
          {paths.map((p, idx) => {
            const isLeft = idx < 3;
            return (
              <motion.path
                key={`flow-${idx}`}
                d={p.d}
                fill="none"
                stroke={isLeft ? 'url(#leftToCenter)' : 'url(#centerToRight)'}
                strokeWidth="1.5"
                strokeDasharray="6, 18"
                animate={{
                  strokeDashoffset: isLeft ? [0, -48] : [0, 48]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "linear"
                }}
              />
            );
          })}

          {/* Center Node (Logos Analytics Engine) */}
          <g transform={`translate(${centerNode.x}, ${centerNode.y})`}>
            {/* Multi-layered Pulsing Glow behind Center Node */}
            <motion.circle
              r="24"
              fill="none"
              stroke="#7fee64"
              strokeWidth="1"
              opacity="0.1"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
            <motion.circle
              r="18"
              fill="none"
              stroke="#7fee64"
              strokeWidth="1.5"
              opacity="0.2"
              animate={{ scale: [1, 1.25, 1], rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              strokeDasharray="4, 4"
            />
            <circle
              r="14"
              fill="#061203"
              stroke="#7fee64"
              strokeWidth="2"
              className="filter"
              style={{ filter: 'url(#nodeGlow)' }}
            />
            {/* Logos stylized inner symbol */}
            <motion.polygon
              points="-4,-5 6,0 -4,5"
              fill="#7fee64"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
            <text
              y="28"
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.4)"
              fontSize="8"
              fontFamily="Outfit"
              fontWeight="600"
              letterSpacing="1"
              className="uppercase"
            >
              LOGOS ENGINE
            </text>
          </g>

          {/* Left Nodes (Inputs) */}
          {leftNodes.map((n) => {
            const Icon = n.icon;
            const isHovered = hoveredNode === n.id;
            return (
              <g
                key={n.id}
                transform={`translate(${n.x}, ${n.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredNode(n.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Glow ring */}
                <motion.circle
                  r="16"
                  fill="none"
                  stroke={n.color}
                  strokeWidth="1"
                  animate={{
                    opacity: isHovered ? 0.3 : 0.05,
                    scale: isHovered ? 1.2 : 1
                  }}
                />
                
                {/* Solid core circle */}
                <circle
                  r="12"
                  fill="#030303"
                  stroke={isHovered ? n.color : 'rgba(255, 255, 255, 0.15)'}
                  strokeWidth="1.5"
                  className="transition-colors duration-300"
                />

                {/* Lucide icon rendered inside SVG */}
                <g transform="translate(-6, -6)">
                  <Icon size={12} color={isHovered ? n.color : '#e6f4e3'} className="transition-colors duration-300" />
                </g>

                {/* Label text */}
                <text
                  x="-18"
                  y="4"
                  textAnchor="end"
                  fill={isHovered ? '#7fee64' : 'rgba(200, 249, 182, 0.6)'}
                  fontSize="9"
                  fontFamily="Outfit"
                  fontWeight={isHovered ? "600" : "500"}
                  className="transition-colors duration-300 uppercase tracking-wider"
                >
                  {n.label}
                </text>
              </g>
            );
          })}

          {/* Right Nodes (Outputs) */}
          {rightNodes.map((n) => {
            const Icon = n.icon;
            const isHovered = hoveredNode === n.id;
            return (
              <g
                key={n.id}
                transform={`translate(${n.x}, ${n.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredNode(n.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Glow ring */}
                <motion.circle
                  r="16"
                  fill="none"
                  stroke={n.color}
                  strokeWidth="1"
                  animate={{
                    opacity: isHovered ? 0.3 : 0.05,
                    scale: isHovered ? 1.2 : 1
                  }}
                />
                
                {/* Solid core circle */}
                <circle
                  r="12"
                  fill="#030303"
                  stroke={isHovered ? n.color : 'rgba(255, 255, 255, 0.15)'}
                  strokeWidth="1.5"
                  className="transition-colors duration-300"
                />

                {/* Lucide icon */}
                <g transform="translate(-6, -6)">
                  <Icon size={12} color={isHovered ? n.color : '#e6f4e3'} className="transition-colors duration-300" />
                </g>

                {/* Label text */}
                <text
                  x="18"
                  y="4"
                  textAnchor="start"
                  fill={isHovered ? '#7fee64' : 'rgba(200, 249, 182, 0.6)'}
                  fontSize="9"
                  fontFamily="Outfit"
                  fontWeight={isHovered ? "600" : "500"}
                  className="transition-colors duration-300 uppercase tracking-wider"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

    </div>
  );
};
