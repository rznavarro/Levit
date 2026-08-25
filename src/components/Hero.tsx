import React from 'react';
import { MessageSquare, ArrowDown, ShieldCheck, MapPin, Clock, Award, Sparkles, Building2 } from 'lucide-react';
import { ContactConfig } from '../types';

interface HeroProps {
  contactConfig: ContactConfig;
  onOpenTasacion: () => void;
}

export const Hero: React.FC<HeroProps> = ({ contactConfig, onOpenTasacion }) => {
  const whatsappUrl = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hola Levit Inmobiliaria, me comunico desde la portada web para realizar una consulta sobre una propiedad o servicio.'
  )}`;

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0b0d12]">
      {/* Background Architectural Canvas with Refined Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=85"
          alt="Arquitectura clásica y moderna en Buenos Aires"
          className="w-full h-full object-cover object-center opacity-25 scale-105 transform transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/80 to-[#0b0d12]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c5a880]/10 via-transparent to-transparent opacity-50" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Editorial Eyebrow / Location & Heritage Badge */}
        <div
          id="hero-eyebrow"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#151923]/90 border border-[#c5a880]/30 text-xs text-[#ebd3b0] mb-8 backdrop-blur-sm shadow-lg animate-in fade-in slide-in-from-bottom-3 duration-500"
        >
          <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
          <span className="font-medium tracking-wide">Florida 860, Local 70 • Microcentro, CABA</span>
          <span className="w-1 h-1 rounded-full bg-[#c5a880]/60 hidden sm:inline-block" />
          <span className="text-[#9ca3af] hidden sm:inline-block">Trayectoria desde 2004</span>
        </div>

        {/* Dviga-inspired Strong Statement Headline */}
        <h1
          id="hero-main-title"
          className="font-serif-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-5xl leading-[1.18] sm:leading-[1.15] mb-8"
        >
          Más de 20 años ayudando a familias y empresas a encontrar la{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#dfc299] via-[#ebd3b0] to-[#c5a880] italic font-serif">
            propiedad ideal
          </span>{' '}
          en Buenos Aires.
        </h1>

        {/* Narrative Subtitle with Editorial Weight */}
        <p
          id="hero-subtitle"
          className="text-base sm:text-lg md:text-xl text-[#94a3b8] max-w-3xl font-light leading-relaxed mb-10 text-balance"
        >
          Bróker inmobiliario especializado en el microcentro porteño, el corredor norte y zonas residenciales de CABA y GBA. 
          Alquileres, compraventa transparente, tasaciones sin cargo y administración integral con atención 100% personalizada.
        </p>

        {/* Primary CTA Block - Focused WhatsApp Direct Action (Fixed & Verified) */}
        <div id="hero-actions" className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14">
          <a
            id="hero-btn-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#c5a880] to-[#dfc299] hover:from-[#dfc299] hover:to-[#ebd3b0] text-[#0b0d12] text-sm font-bold uppercase tracking-wider rounded-sm shadow-xl hover:shadow-[#c5a880]/20 transition-all transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 fill-[#0b0d12]" />
            <span>Chatear por WhatsApp</span>
            <span className="text-[10px] px-2 py-0.5 bg-[#0b0d12]/10 rounded-full font-medium ml-1">
              Respuesta Rápida
            </span>
          </a>

          <button
            id="hero-btn-tasacion"
            onClick={onOpenTasacion}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#141822] hover:bg-[#1a202d] text-[#e2e8f0] hover:text-white border border-[#2c3447] hover:border-[#c5a880]/50 text-sm font-medium uppercase tracking-wider rounded-sm transition-all"
          >
            <Building2 className="w-4 h-4 text-[#c5a880]" />
            <span>Solicitar Tasación Sin Cargo</span>
          </button>
        </div>

        {/* Trust Badges Row */}
        <div
          id="hero-trust-bar"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-[#1f2533] w-full max-w-4xl text-left"
        >
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#c5a880] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider">Matriculados</p>
              <p className="text-[11px] text-[#94a3b8]">Corredores CUCICBA</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#c5a880] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider">Horario de Oficina</p>
              <p className="text-[11px] text-[#94a3b8]">Lun a Vie 12:00 a 18:00 hs</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Award className="w-4 h-4 text-[#c5a880] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider">Sin Costo</p>
              <p className="text-[11px] text-[#94a3b8]">Tasaciones en 48hs</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#c5a880] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider">Trato Directo</p>
              <p className="text-[11px] text-[#94a3b8]">Atención sin intermediarios</p>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Down Anchor */}
        <a
          href="#estadisticas"
          className="mt-12 text-[#64748b] hover:text-[#c5a880] transition-colors flex flex-col items-center gap-1 group"
          aria-label="Desplazarse hacia las estadísticas"
        >
          <span className="text-[10px] uppercase tracking-widest text-[#64748b] group-hover:text-[#c5a880]">Explorar</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#c5a880]" />
        </a>
      </div>
    </section>
  );
};
