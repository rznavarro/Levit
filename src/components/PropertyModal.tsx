import React, { useState } from 'react';
import { Property, ContactConfig } from '../types';
import { X, MapPin, Maximize2, Bath, BedDouble, Layers, Calendar, MessageSquare, Check, ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  contactConfig: ContactConfig;
  onBookVisit: (property: Property) => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  onClose,
  contactConfig,
  onBookVisit,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!property) return null;

  const images = property.images && property.images.length > 0 ? property.images : [property.imageUrl];

  const whatsappMessage = `Hola Levit Inmobiliaria, me interesa la propiedad ref: [${property.code}] "${property.title}" en ${property.neighborhood}. Quisiera recibir más información o coordinar una visita.`;
  const whatsappUrl = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const formatPrice = () => {
    if (property.priceUSD) {
      return `USD ${property.priceUSD.toLocaleString('es-AR')}`;
    }
    if (property.priceARS) {
      return `$ ${property.priceARS.toLocaleString('es-AR')}`;
    }
    return 'Consultar Valor';
  };

  const getOperationLabel = () => {
    switch (property.operation) {
      case 'venta':
        return 'En Venta';
      case 'alquiler':
        return 'Alquiler Tradicional';
      case 'alquiler_temporario':
        return 'Alquiler Temporario';
      default:
        return 'Disponible';
    }
  };

  return (
    <div
      id="property-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07090e]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="property-modal-card"
        className="relative w-full max-w-4xl bg-[#12151f] border border-[#262e40] rounded-sm shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#202738] bg-[#161a26]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[#c5a880] tracking-wider px-2 py-0.5 bg-[#1b2233] border border-[#2b364e] rounded-xs">
              {property.code}
            </span>
            <span className="text-xs uppercase tracking-widest text-[#94a3b8]">
              {property.neighborhood}, {property.zone}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#94a3b8] hover:text-white bg-[#1c212e] hover:bg-[#252c3d] rounded-xs transition-colors"
            aria-label="Cerrar ficha"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Gallery View */}
          <div className="space-y-3">
            <div className="relative aspect-video w-full rounded-sm overflow-hidden bg-[#090b10] border border-[#202738]">
              <img
                src={images[activeImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 px-3 py-1 bg-[#0b0d12]/90 border border-[#c5a880]/40 text-[#ebd3b0] text-xs font-bold uppercase tracking-wider rounded-xs backdrop-blur-sm">
                {getOperationLabel()}
              </div>

              {images.length > 1 && (
                <div className="absolute inset-y-0 inset-x-3 flex items-center justify-between pointer-events-none">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
                    }}
                    className="p-2 bg-[#0b0d12]/80 hover:bg-[#0b0d12] text-white rounded-xs pointer-events-auto transition-colors border border-[#2d374d]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                    }}
                    className="p-2 bg-[#0b0d12]/80 hover:bg-[#0b0d12] text-white rounded-xs pointer-events-auto transition-colors border border-[#2d374d]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`relative w-20 h-14 rounded-xs overflow-hidden shrink-0 border transition-all ${
                      i === activeImageIndex
                        ? 'border-[#c5a880] ring-1 ring-[#c5a880]'
                        : 'border-[#222838] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Price Block */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#202738]">
            <div className="space-y-1">
              <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-white leading-tight">
                {property.title}
              </h2>
              <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>{property.address} • {property.neighborhood}, {property.zone}</span>
              </div>
            </div>

            <div className="text-left md:text-right bg-[#171b26] p-4 rounded-xs border border-[#242c3d] shrink-0">
              <div className="text-xs uppercase tracking-widest text-[#9ca3af]">Valor Publicado</div>
              <div className="font-serif-title text-2xl sm:text-3xl font-bold text-[#ebd3b0]">
                {formatPrice()}
              </div>
              {property.expensesARS ? (
                <div className="text-xs text-[#718096] mt-0.5">
                  Expensas: ${property.expensesARS.toLocaleString('es-AR')}
                </div>
              ) : null}
            </div>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-[#161a26] border border-[#22293b] rounded-xs flex items-center gap-3">
              <Maximize2 className="w-4 h-4 text-[#c5a880]" />
              <div>
                <div className="text-[10px] uppercase text-[#718096]">Superficie</div>
                <div className="text-xs font-bold text-white">{property.coveredAreaM2} m² cubiertos</div>
              </div>
            </div>

            <div className="p-3 bg-[#161a26] border border-[#22293b] rounded-xs flex items-center gap-3">
              <Layers className="w-4 h-4 text-[#c5a880]" />
              <div>
                <div className="text-[10px] uppercase text-[#718096]">Ambientes</div>
                <div className="text-xs font-bold text-white">{property.rooms} Ambientes</div>
              </div>
            </div>

            <div className="p-3 bg-[#161a26] border border-[#22293b] rounded-xs flex items-center gap-3">
              <BedDouble className="w-4 h-4 text-[#c5a880]" />
              <div>
                <div className="text-[10px] uppercase text-[#718096]">Dormitorios</div>
                <div className="text-xs font-bold text-white">{property.bedrooms || '—'}</div>
              </div>
            </div>

            <div className="p-3 bg-[#161a26] border border-[#22293b] rounded-xs flex items-center gap-3">
              <Bath className="w-4 h-4 text-[#c5a880]" />
              <div>
                <div className="text-[10px] uppercase text-[#718096]">Baños</div>
                <div className="text-xs font-bold text-white">{property.bathrooms}</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-white font-bold">
              Descripción de la Propiedad
            </h3>
            <p className="text-sm text-[#94a3b8] font-light leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Highlights List */}
          {property.highlights && property.highlights.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-widest text-white font-bold">
                Puntos Destacados & Amenities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {property.highlights.map((h, hIdx) => (
                  <div
                    key={hIdx}
                    className="flex items-center gap-2 p-2.5 bg-[#161a26] border border-[#22293b] rounded-xs text-xs text-[#cbd5e1]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trust Banner */}
          <div className="p-4 bg-[#151924] border border-[#232b3d] rounded-xs flex items-center gap-3 text-xs text-[#94a3b8]">
            <ShieldCheck className="w-5 h-5 text-[#c5a880] shrink-0" />
            <span>
              Operación intermediada con matrícula profesional. Atención presencial en Florida 860, Local 70, Microcentro CABA.
            </span>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-[#202738] bg-[#161a26]">
          <span className="text-xs text-[#9ca3af] hidden sm:inline-block">
            Referencia: <strong className="text-white font-mono">{property.code}</strong>
          </span>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onBookVisit(property);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1c2230] hover:bg-[#252c3d] text-white border border-[#2d374d] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>Coordinar Visita</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-xs transition-all shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Consultar en WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
