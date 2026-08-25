import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/levitData';
import { ContactConfig, ServiceDetail } from '../types';
import { Check, ArrowRight, MessageSquare, KeyRound, ArrowLeftRight, Calculator, FileCheck, Layers } from 'lucide-react';

interface ServicesDeepDiveProps {
  contactConfig: ContactConfig;
  onSelectQueryType: (type: 'general' | 'propiedad' | 'tasacion' | 'visita') => void;
}

export const ServicesDeepDive: React.FC<ServicesDeepDiveProps> = ({ contactConfig, onSelectQueryType }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES_DATA[0].id);

  const activeService = SERVICES_DATA.find((s) => s.id === activeServiceId) || SERVICES_DATA[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'alquileres':
        return <KeyRound className="w-5 h-5" />;
      case 'compra-venta':
        return <ArrowLeftRight className="w-5 h-5" />;
      case 'tasaciones':
        return <Calculator className="w-5 h-5" />;
      case 'administracion':
        return <FileCheck className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  const handleCtaClick = (service: ServiceDetail) => {
    if (service.id === 'tasaciones') {
      onSelectQueryType('tasacion');
      const contactEl = document.getElementById('contacto');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      const waUrl = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(service.whatsappPreset)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="servicios" className="py-24 bg-[#0e1118] border-t border-[#1c2230] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#1c2230]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              03 / Especialización por Área
            </span>
            <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2">
              Servicios inmobiliarios de alcance integral
            </h2>
          </div>
          <p className="text-sm text-[#94a3b8] max-w-md font-light leading-relaxed">
            Cada pilar operativo de Levit Inmobiliaria está respaldado por metodología notarial, técnica y comercial adaptada a la legislación argentina vigente.
          </p>
        </div>

        {/* Dviga-style Service Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {SERVICES_DATA.map((srv) => {
            const isSelected = srv.id === activeServiceId;
            return (
              <button
                key={srv.id}
                id={`tab-service-${srv.id}`}
                onClick={() => setActiveServiceId(srv.id)}
                className={`p-4 sm:p-5 text-left rounded-sm transition-all border flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#181d29] border-[#c5a880] text-white shadow-lg'
                    : 'bg-[#12151f] border-[#222838] text-[#8e9bb0] hover:text-[#cbd5e1] hover:border-[#323b50]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-[10px] font-mono tracking-widest ${
                      isSelected ? 'text-[#c5a880]' : 'text-[#58647a]'
                    }`}
                  >
                    [ {srv.number} ]
                  </span>
                  <div
                    className={`p-2 rounded-xs ${
                      isSelected
                        ? 'bg-[#c5a880] text-[#0b0d12]'
                        : 'bg-[#1c212e] text-[#718096]'
                    }`}
                  >
                    {getServiceIcon(srv.id)}
                  </div>
                </div>
                <div>
                  <h3
                    className={`text-sm sm:text-base font-bold uppercase tracking-wider ${
                      isSelected ? 'text-white' : 'text-[#cbd5e1]'
                    }`}
                  >
                    {srv.title.split(' ')[0]} {srv.title.split(' ')[1] || ''}
                  </h3>
                  <p className="text-[11px] text-[#718096] line-clamp-1 mt-0.5">
                    {srv.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Service Deep-Dive Expanded Content Card */}
        <div className="bg-[#12151e] border border-[#202738] rounded-sm p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column (7 cols): Main Description, Context & Features */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#191f2c] border border-[#273247] text-[#c5a880] text-xs uppercase tracking-widest font-mono">
                <span>SECTOR // {activeService.number}</span>
              </div>

              <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white">
                {activeService.title}
              </h3>

              <p className="font-editorial text-lg sm:text-xl text-[#ebd3b0] italic leading-snug">
                {activeService.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#94a3b8] font-light leading-relaxed">
                {activeService.description}
              </p>

              {/* Bullet Highlights */}
              <div className="pt-4 border-t border-[#1f2637] space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-white font-semibold">
                  Garantías & Características Clave
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeService.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2.5 text-xs text-[#cbd5e1] p-2.5 rounded-xs bg-[#161a26] border border-[#232b3d]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Action */}
              <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
                <button
                  id={`cta-service-${activeService.id}`}
                  onClick={() => handleCtaClick(activeService)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-md transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{activeService.ctaLabel}</span>
                </button>

                <span className="text-xs text-[#718096]">
                  Atención en Florida 860 o vía WhatsApp directo
                </span>
              </div>
            </div>

            {/* Right Column (5 cols): Step by Step Process Timeline */}
            <div className="lg:col-span-5 bg-[#151924] border border-[#232b3d] p-6 sm:p-8 rounded-sm space-y-6">
              <div className="pb-3 border-b border-[#232b3d]">
                <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-bold">
                  Metodología de Trabajo
                </h4>
                <p className="text-xs text-[#828fa3] mt-1">
                  Proceso paso a paso para {activeService.title.toLowerCase()}
                </p>
              </div>

              <div className="space-y-5">
                {activeService.steps.map((st, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-4 group">
                    <div className="w-8 h-8 rounded-xs bg-[#1d2333] border border-[#2f394f] text-[#c5a880] text-xs font-mono font-bold flex items-center justify-center shrink-0 group-hover:border-[#c5a880] group-hover:bg-[#c5a880] group-hover:text-[#0b0d12] transition-colors">
                      {st.step}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                        {st.title}
                      </h5>
                      <p className="text-xs text-[#828fa3] font-light leading-relaxed mt-1">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Service Info Banner */}
              <div className="p-4 bg-[#10131c] rounded-xs border border-[#1f2637] text-[11px] text-[#9ca3af] leading-relaxed">
                <span className="text-white font-medium">Nota para propietarios:</span> Realizamos tasaciones de inmuebles sin costo ni compromiso en toda la Ciudad de Buenos Aires.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
