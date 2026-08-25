import React from 'react';
import { MapPin, Clock, CheckCircle2, Building, ShieldCheck, ArrowRight } from 'lucide-react';
import { EDITORIAL_STORY } from '../data/levitData';
import { ContactConfig } from '../types';

interface StorySectionProps {
  contactConfig: ContactConfig;
}

export const StorySection: React.FC<StorySectionProps> = ({ contactConfig }) => {
  return (
    <section id="trayectoria" className="py-24 bg-[#0b0d12] text-[#e2e8f0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Eyebrow */}
        <div className="mb-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
            02 / Trayectoria & Filosofía
          </span>
        </div>

        {/* Dviga-style Large Editorial Grid: Title & Manifest Left, Narrative Columns Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (5 cols): Statement, Quote, and Location Card */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-4xl font-bold text-white leading-tight">
              {EDITORIAL_STORY.headline}
            </h2>

            {/* Editorial Quote Card with Warm Accent */}
            <div className="p-6 bg-[#12151e] border-l-2 border-[#c5a880] rounded-r-sm space-y-4">
              <p className="font-editorial text-lg sm:text-xl text-[#ebd3b0] italic leading-relaxed">
                "{EDITORIAL_STORY.quote}"
              </p>
              <div className="pt-2 border-t border-[#222836] flex items-center justify-between text-xs text-[#94a3b8]">
                <span className="font-medium text-white">{EDITORIAL_STORY.author}</span>
                <span className="text-[#c5a880]">Florida 860, CABA</span>
              </div>
            </div>

            {/* Physical Office Card - Real Data Anchor */}
            <div className="p-6 bg-[#141722] border border-[#212736] rounded-sm space-y-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-[#1c2230] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880]">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-white font-bold">
                    Sede Microcentro Porteño
                  </h3>
                  <p className="text-xs text-[#94a3b8]">Atención presencial personalizada</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-[#cbd5e1] pt-2 border-t border-[#212736]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-medium">Dirección:</strong> {contactConfig.address} ({contactConfig.addressDetails})
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-medium">Horario:</strong> {contactConfig.schedule}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-medium">Garantía:</strong> Martilleros y Corredores Matriculados
                  </span>
                </div>
              </div>

              <a
                href={contactConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#c5a880] hover:text-[#ebd3b0] font-medium pt-1 group"
              >
                <span>Ver ubicación en Google Maps</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): Narrative Long Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 text-[#94a3b8] font-light leading-relaxed text-base sm:text-lg">
            {EDITORIAL_STORY.paragraphs.map((p, idx) => (
              <p key={idx} className="text-balance">
                {idx === 0 && (
                  <span className="float-left text-4xl sm:text-5xl font-serif-title font-bold text-[#c5a880] pr-3 pt-1 leading-none">
                    F
                  </span>
                )}
                {p}
              </p>
            ))}

            {/* Core Values Checklist */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#1c2230]">
              <div className="flex items-start gap-3 p-4 bg-[#12151e] border border-[#202738] rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Transparencia Notarial</h4>
                  <p className="text-xs text-[#828fa3] mt-1">Revisión exhaustiva previa de dominios e inhibiciones.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#12151e] border border-[#202738] rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Precios Reales de Cierre</h4>
                  <p className="text-xs text-[#828fa3] mt-1">Conocimiento empírico de valores de escrituración en CABA.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#12151e] border border-[#202738] rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Respaldo a Propietarios</h4>
                  <p className="text-xs text-[#828fa3] mt-1">Cobranza puntual y mediación sin fricciones.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#12151e] border border-[#202738] rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Atención en Microcentro</h4>
                  <p className="text-xs text-[#828fa3] mt-1">Presencia en Florida 860 de lunes a viernes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
