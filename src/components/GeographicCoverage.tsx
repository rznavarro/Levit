import React from 'react';
import { ZONES_DATA } from '../data/levitData';
import { MapPin, Navigation, Compass, Building2, Train } from 'lucide-react';

export const GeographicCoverage: React.FC = () => {
  return (
    <section id="cobertura" className="py-24 bg-[#0d0f16] border-t border-[#1c2230] relative text-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-[#1c2230]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              05 / Territorio & Localización
            </span>
            <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2">
              Cobertura estratégica en CABA y GBA
            </h2>
          </div>
          <p className="text-sm text-[#94a3b8] max-w-md font-light leading-relaxed">
            Especialistas con base en calle Florida 860, extendiendo nuestra gestión a los principales corredores residenciales, corporativos e industriales metropolitanos.
          </p>
        </div>

        {/* Dviga-style Zone Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ZONES_DATA.map((zone, zIdx) => (
            <div
              key={zone.id}
              id={`zone-card-${zone.id}`}
              className="p-6 sm:p-8 bg-[#12151f] border border-[#202738] hover:border-[#c5a880]/40 rounded-sm transition-all duration-300 space-y-6 flex flex-col justify-between shadow-lg"
            >
              {/* Header of Card */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-[#64748b]">
                    [ ZONA 0{zIdx + 1} ]
                  </span>
                  <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-xs bg-[#19202e] text-[#c5a880] border border-[#263147] font-semibold">
                    {zone.tag}
                  </span>
                </div>

                <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-white">
                  {zone.name}
                </h3>
                <p className="text-xs text-[#94a3b8] uppercase tracking-wider font-medium">
                  {zone.type}
                </p>
              </div>

              {/* Editorial Description */}
              <p className="text-xs sm:text-sm text-[#8a98ad] font-light leading-relaxed">
                {zone.description}
              </p>

              {/* Typical Units & Strategic Value */}
              <div className="space-y-3 pt-4 border-t border-[#1c2333]">
                <div className="flex items-start gap-2.5 text-xs text-[#cbd5e1]">
                  <Building2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-medium">Inmuebles habituales: </strong>
                    <span className="text-[#8a98ad]">{zone.typicalUnits}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#cbd5e1]">
                  <Compass className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-medium">Ventaja de mercado: </strong>
                    <span className="text-[#8a98ad]">{zone.strategicValue}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#cbd5e1]">
                  <Train className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white font-medium">Conectividad: </strong>
                    <span className="text-[#8a98ad]">{zone.connectivity}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Geographic Summary Highlight */}
        <div className="mt-12 p-6 bg-[#151924] border-l-2 border-[#c5a880] rounded-r-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#c5a880] shrink-0" />
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              <strong className="text-white">¿Tiene un inmueble en otra zona de CABA o GBA?</strong> Contamos con red de colegas y tasamos propiedades en todos los barrios porteños y corredor metropolitano.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
