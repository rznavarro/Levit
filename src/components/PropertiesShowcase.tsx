import React, { useState } from 'react';
import { SAMPLE_PROPERTIES } from '../data/levitData';
import { Property, ContactConfig, OperationType } from '../types';
import { MapPin, Maximize2, Layers, MessageSquare, ArrowUpRight, Filter, Eye } from 'lucide-react';

interface PropertiesShowcaseProps {
  contactConfig: ContactConfig;
  onSelectProperty: (property: Property) => void;
  onBookVisit: (property: Property) => void;
}

export const PropertiesShowcase: React.FC<PropertiesShowcaseProps> = ({
  contactConfig,
  onSelectProperty,
  onBookVisit,
}) => {
  const [selectedOperation, setSelectedOperation] = useState<OperationType>('todas');
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');

  const filteredProperties = SAMPLE_PROPERTIES.filter((prop) => {
    const matchesOp = selectedOperation === 'todas' || prop.operation === selectedOperation;
    const matchesCat = selectedCategory === 'todas' || prop.category === selectedCategory;
    return matchesOp && matchesCat;
  });

  const getWhatsAppPropertyUrl = (prop: Property) => {
    const text = `Hola Levit Inmobiliaria, me comunico para consultar por la propiedad "${prop.title}" (Ref: ${prop.code}) en ${prop.neighborhood}.`;
    return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const formatPrice = (prop: Property) => {
    if (prop.priceUSD) return `USD ${prop.priceUSD.toLocaleString('es-AR')}`;
    if (prop.priceARS) return `$ ${prop.priceARS.toLocaleString('es-AR')}`;
    return 'Consultar';
  };

  const getOperationBadge = (op: string) => {
    switch (op) {
      case 'venta':
        return { label: 'Venta', bg: 'bg-[#1b253b] text-[#93c5fd] border-[#2b3e66]' };
      case 'alquiler':
        return { label: 'Alquiler', bg: 'bg-[#1c2c24] text-[#86efac] border-[#294c3a]' };
      case 'alquiler_temporario':
        return { label: 'Temporario', bg: 'bg-[#312518] text-[#fcd34d] border-[#594226]' };
      default:
        return { label: 'Disponible', bg: 'bg-[#1e2330] text-[#cbd5e1] border-[#2c3447]' };
    }
  };

  return (
    <section id="propiedades" className="py-24 bg-[#0b0d12] text-[#e2e8f0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#1c2230]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              04 / Cartera de Propiedades
            </span>
            <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2">
              Unidades seleccionadas en CABA
            </h2>
          </div>
          <p className="text-sm text-[#94a3b8] max-w-md font-light leading-relaxed">
            Cartera representativa de oficinas corporativas en Microcentro, residencias de estilo en Recoleta, unidades amobladas en Palermo y pisos exclusivos.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 p-4 bg-[#12151e] border border-[#202738] rounded-sm">
          {/* Operation Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[#64748b] mr-2 uppercase tracking-wider hidden sm:inline-block">
              Operación:
            </span>
            {[
              { id: 'todas', label: 'Todas' },
              { id: 'venta', label: 'En Venta' },
              { id: 'alquiler', label: 'Alquiler' },
              { id: 'alquiler_temporario', label: 'Temporarios' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedOperation(tab.id as OperationType)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-wider rounded-xs transition-all ${
                  selectedOperation === tab.id
                    ? 'bg-[#c5a880] text-[#0b0d12] font-bold shadow-sm'
                    : 'bg-[#181c26] text-[#8e9bb0] hover:text-white border border-[#252c3d]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Category Quick Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-[#c5a880]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#181c26] border border-[#272f42] text-xs text-[#cbd5e1] rounded-xs px-3 py-1.5 focus:outline-none focus:border-[#c5a880]"
            >
              <option value="todas">Todos los tipos (Oficinas, Deptos, Locales)</option>
              <option value="oficina">Oficinas Corporativas</option>
              <option value="departamento">Departamentos</option>
              <option value="local">Locales Comerciales</option>
            </select>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((prop) => {
            const badge = getOperationBadge(prop.operation);
            return (
              <div
                key={prop.id}
                id={`property-card-${prop.id}`}
                className="group bg-[#12151f] border border-[#202738] hover:border-[#c5a880]/50 rounded-sm overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl"
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-[16/10] w-full bg-[#0d0f15] overflow-hidden">
                  <img
                    src={prop.imageUrl}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12151f] via-transparent to-black/30" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs border backdrop-blur-sm ${badge.bg}`}
                    >
                      {badge.label}
                    </span>
                    <span className="text-[11px] font-mono text-white/90 bg-black/60 px-2 py-0.5 rounded-xs backdrop-blur-sm border border-white/10">
                      {prop.code}
                    </span>
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 left-3">
                    <span className="font-serif-title text-xl sm:text-2xl font-bold text-white drop-shadow-md">
                      {formatPrice(prop)}
                    </span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-[#c5a880]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="font-medium tracking-wide">
                        {prop.neighborhood}, {prop.zone}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-[#ebd3b0] transition-colors line-clamp-2 leading-snug">
                      {prop.title}
                    </h3>

                    <p className="text-xs text-[#828fa3] line-clamp-2 font-light leading-relaxed">
                      {prop.description}
                    </p>
                  </div>

                  {/* Spec Row */}
                  <div className="grid grid-cols-2 gap-2 py-3 border-y border-[#1c2333] text-xs text-[#cbd5e1]">
                    <div className="flex items-center gap-2">
                      <Maximize2 className="w-3.5 h-3.5 text-[#64748b]" />
                      <span>{prop.coveredAreaM2} m² cubiertos</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#64748b]" />
                      <span>{prop.rooms} Ambientes</span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-2 flex items-center gap-2">
                    <button
                      onClick={() => onSelectProperty(prop)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#171b26] hover:bg-[#202738] text-white text-xs font-semibold uppercase tracking-wider rounded-xs border border-[#293347] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>Ver Ficha</span>
                    </button>

                    <a
                      href={getWhatsAppPropertyUrl(prop)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-2.5 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] rounded-xs transition-colors"
                      title="Consultar por WhatsApp"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 p-6 sm:p-8 bg-[#12151e] border border-[#202738] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              ¿No encontró la propiedad que busca en la lista?
            </h4>
            <p className="text-xs text-[#828fa3]">
              Disponemos de más de 100 inmuebles en gestión y búsqueda personalizada en Microcentro, Retiro, Recoleta y Corredor Norte.
            </p>
          </div>

          <a
            href={`https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(
              'Hola Levit Inmobiliaria, busco una propiedad con características específicas en Buenos Aires. ¿Podrían asesorarme?'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-xs shadow-md transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Consultar Búsqueda a Medida</span>
          </a>
        </div>
      </div>
    </section>
  );
};
