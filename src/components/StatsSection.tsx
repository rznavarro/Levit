import React from 'react';
import { LEVIT_STATS } from '../data/levitData';

export const StatsSection: React.FC = () => {
  return (
    <section id="estadisticas" className="py-20 bg-[#0d0f16] border-y border-[#1c2230] relative overflow-hidden">
      {/* Subtle architectural grid accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f25330a_1px,transparent_1px),linear-gradient(to_bottom,#1f25330a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Dviga-style numbered index and statement */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-[#1c2230]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              01 / Solidez y Métricas Reales
            </span>
            <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2">
              Hechos que respaldan cada operación
            </h2>
          </div>
          <p className="text-sm text-[#94a3b8] max-w-md font-light leading-relaxed">
            Sin estimaciones abstractas. Datos concretos construidos a lo largo de dos décadas de presencia continua en el mercado inmobiliario de Buenos Aires.
          </p>
        </div>

        {/* Massive Facts Grid - Dviga style layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {LEVIT_STATS.map((stat, index) => (
            <div
              key={index}
              id={`stat-item-${index + 1}`}
              className="relative p-6 lg:p-8 bg-[#12151f] border border-[#202738] hover:border-[#c5a880]/40 rounded-sm transition-all duration-300 group flex flex-col justify-between min-h-[260px] shadow-sm hover:shadow-xl"
            >
              {/* Top Row: Index and Unit */}
              <div className="flex items-center justify-between pb-4 border-b border-[#1c2333]">
                <span className="text-[11px] font-mono tracking-widest text-[#64748b] group-hover:text-[#c5a880] transition-colors">
                  [ 0{index + 1} ]
                </span>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-xs bg-[#191f2c] text-[#9ca3af] font-medium border border-[#252e40]">
                  {stat.unit}
                </span>
              </div>

              {/* Massive Value Display */}
              <div className="my-6">
                <div className="font-serif-title text-4xl sm:text-5xl lg:text-5xl font-bold text-white tracking-tight group-hover:text-[#ebd3b0] transition-colors">
                  {stat.number}
                </div>
                <div className="text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider mt-2">
                  {stat.label}
                </div>
              </div>

              {/* Bottom Context Explanation */}
              <p className="text-xs text-[#828fa3] leading-relaxed pt-3 border-t border-[#1c2333]/70 font-light">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
