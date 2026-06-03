import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  label: string;
  value: number;
  secondaryVal: string;
  tooltipText: string;
}

export const InteractiveChart: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data: DataPoint[] = [
    { label: 'Jan', value: 30, secondaryVal: '1.2x', tooltipText: 'Relatórios manuais - Eficiência inicial' },
    { label: 'Fev', value: 45, secondaryVal: '1.8x', tooltipText: 'Integração de fontes de dados' },
    { label: 'Mar', value: 55, secondaryVal: '2.5x', tooltipText: 'Automação de ETL & Dashboards' },
    { label: 'Abr', value: 75, secondaryVal: '4.2x', tooltipText: 'Introdução de IA preditiva de demanda' },
    { label: 'Mai', value: 88, secondaryVal: '6.8x', tooltipText: 'Cultura data-driven ativa - ROI superado' },
    { label: 'Jun', value: 96, secondaryVal: '9.4x', tooltipText: 'Otimização contínua em tempo real' },
  ];

  // SVG dimensions
  const width = 500;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Map data to SVG coordinates
  const points = data.map((d, index) => {
    const x = paddingLeft + (index / (data.length - 1)) * chartWidth;
    // Map value (0-100) to height
    const y = paddingTop + chartHeight - (d.value / 100) * chartHeight;
    return { x, y, ...d };
  });

  // Build the SVG path string
  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  // Gradient area path string
  const areaD = `${pathD} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;

  return (
    <div className="w-full bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden group">
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-brand-green/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-publica font-medium text-lg text-white uppercase tracking-wider">Métricas de Crescimento</h3>
          <p className="font-inter text-xs text-brand-light/60">Evolução da Eficiência Operacional pós-Logos</p>
        </div>
        <div className="text-right">
          <span className="font-publica text-brand-green text-2xl font-bold tracking-tight">
            {hoveredIndex !== null ? data[hoveredIndex].secondaryVal : '9.4x'}
          </span>
          <p className="font-inter text-[10px] text-brand-light/40 uppercase tracking-widest">Aceleração de Negócio</p>
        </div>
      </div>

      <div className="relative w-full aspect-[5/2.2]">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            {/* Linear Gradient for Line */}
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7fee64" />
              <stop offset="100%" stopColor="#c8f9b6" />
            </linearGradient>
            
            {/* Area Gradient */}
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fee64" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#7fee64" stopOpacity="0" />
            </linearGradient>

            {/* Drop Shadow Filter */}
            <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#7fee64" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = paddingTop + chartHeight - (tick / 100) * chartHeight;
            return (
              <g key={tick}>
                <line 
                  x1={paddingLeft} 
                  y1={y} 
                  x2={width - paddingRight} 
                  y2={y} 
                  stroke="rgba(255, 255, 255, 0.05)" 
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text 
                  x={paddingLeft - 10} 
                  y={y + 4} 
                  fill="rgba(200, 249, 182, 0.4)" 
                  fontSize="9" 
                  fontFamily="Inter"
                  textAnchor="end"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* Fill Area with Animation */}
          <motion.path 
            d={areaD} 
            fill="url(#areaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          />

          {/* Main Chart Line with Drawing Animation */}
          <motion.path 
            d={pathD} 
            fill="none" 
            stroke="url(#lineGrad)" 
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#shadow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Data Points / Interaction Nodes */}
          {points.map((p, i) => (
            <g key={i} className="cursor-pointer">
              {/* Invisible larger hover circle */}
              <circle
                cx={p.x}
                cy={p.y}
                r="14"
                fill="transparent"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
              {/* Outer pulsing ring */}
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={hoveredIndex === i ? 7 : 4}
                fill="none"
                stroke="#c8f9b6"
                strokeWidth={hoveredIndex === i ? 2.5 : 1}
                animate={hoveredIndex === i ? { scale: [1, 1.3, 1] } : {}}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
              {/* Inner dot */}
              <circle
                cx={p.x}
                cy={p.y}
                r="3"
                fill="#7fee64"
              />
              {/* X Axis Labels */}
              <text
                x={p.x}
                y={height - 12}
                fill={hoveredIndex === i ? "#7fee64" : "rgba(200, 249, 182, 0.5)"}
                fontSize="10"
                fontFamily="Outfit"
                fontWeight={hoveredIndex === i ? "600" : "400"}
                textAnchor="middle"
                className="transition-colors duration-200"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Interactive Description Tooltip Box */}
      <div className="mt-4 p-3 bg-brand-dark/60 rounded-xl border border-white/5 min-h-[60px] flex items-center justify-between transition-all duration-300">
        <div>
          <span className="font-publica text-[10px] text-brand-green font-semibold tracking-wider block uppercase mb-0.5">
            {hoveredIndex !== null ? `Mês: ${data[hoveredIndex].label}` : 'Explore o Crescimento'}
          </span>
          <p className="font-inter text-xs text-brand-light/80 leading-snug">
            {hoveredIndex !== null 
              ? data[hoveredIndex].tooltipText 
              : 'Passe o mouse sobre os pontos do gráfico para visualizar as entregas de cada estágio metodológico da Logos.'}
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0 pl-4">
          <span className="font-publica text-xs text-white font-bold">
            {hoveredIndex !== null ? `${data[hoveredIndex].value}%` : '96%'}
          </span>
          <span className="text-[8px] font-inter text-brand-light/40 uppercase tracking-widest">Eficiência</span>
        </div>
      </div>
    </div>
  );
};
