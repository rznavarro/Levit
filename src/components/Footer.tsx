import React from 'react';
import { ContactConfig } from '../types';
import { MapPin, Phone, Mail, Clock, MessageSquare, Instagram, Facebook, ShieldCheck, ArrowUp, Settings2 } from 'lucide-react';

interface FooterProps {
  contactConfig: ContactConfig;
  onOpenSettings: () => void;
  onSelectQueryType: (type: 'general' | 'propiedad' | 'tasacion' | 'visita') => void;
}

export const Footer: React.FC<FooterProps> = ({ contactConfig, onOpenSettings, onSelectQueryType }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getWhatsAppUrl = (msg?: string) => {
    const text = msg || 'Hola Levit Inmobiliaria, me comunico desde el pie de página de su sitio web.';
    return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <footer id="main-footer" className="bg-[#08090d] text-[#e2e8f0] border-t border-[#1a1f2c] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#181d29]">
          {/* Column 1 (4 cols): Brand, Philosophy & Real Coordinates */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xs bg-[#161a26] border border-[#c5a880]/40 flex items-center justify-center text-[#c5a880]">
                <span className="font-serif-title font-bold text-lg">L</span>
              </div>
              <div>
                <span className="font-serif-title text-xl font-bold tracking-widest text-white block">
                  LEVIT
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#9ca3af] uppercase">
                  Inmobiliaria • Microcentro
                </span>
              </div>
            </div>

            <p className="text-xs text-[#828fa3] font-light leading-relaxed">
              Más de 20 años ayudando a familias y empresas a encontrar la propiedad ideal en Buenos Aires. Trato directo, rigor jurídico y conocimiento hiperlocal.
            </p>

            <div className="pt-2 space-y-2 text-xs text-[#94a3b8]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                <span>{contactConfig.address} ({contactConfig.addressDetails})</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                <span>{contactConfig.schedule}</span>
              </div>
            </div>
          </div>

          {/* Column 2 (3 cols): Services Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-bold">
              Servicios Inmobiliarios
            </h4>
            <ul className="space-y-2 text-xs text-[#8e9bb0]">
              <li>
                <a
                  href="#servicios"
                  className="hover:text-[#ebd3b0] transition-colors flex items-center justify-between"
                >
                  <span>Alquiler Tradicional y Temporario</span>
                  <span className="text-[10px] font-mono text-[#525f75]">[01]</span>
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="hover:text-[#ebd3b0] transition-colors flex items-center justify-between"
                >
                  <span>Compra y Venta de Inmuebles</span>
                  <span className="text-[10px] font-mono text-[#525f75]">[02]</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectQueryType('tasacion');
                    const el = document.getElementById('contacto');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#ebd3b0] transition-colors flex items-center justify-between w-full text-left"
                >
                  <span className="text-[#ebd3b0]">Tasaciones Profesionales Sin Cargo</span>
                  <span className="text-[10px] font-mono text-[#c5a880]">[03]</span>
                </button>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="hover:text-[#ebd3b0] transition-colors flex items-center justify-between"
                >
                  <span>Administración Integral de Alquileres</span>
                  <span className="text-[10px] font-mono text-[#525f75]">[04]</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 (2 cols): Navigation Shortcuts */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-bold">
              Secciones
            </h4>
            <ul className="space-y-2 text-xs text-[#8e9bb0]">
              <li>
                <a href="#trayectoria" className="hover:text-[#ebd3b0] transition-colors">
                  Trayectoria 20 Años
                </a>
              </li>
              <li>
                <a href="#estadisticas" className="hover:text-[#ebd3b0] transition-colors">
                  Hechos & Métricas
                </a>
              </li>
              <li>
                <a href="#propiedades" className="hover:text-[#ebd3b0] transition-colors">
                  Cartera de Propiedades
                </a>
              </li>
              <li>
                <a href="#cobertura" className="hover:text-[#ebd3b0] transition-colors">
                  Zonas CABA & GBA
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-[#ebd3b0] transition-colors">
                  Formulario de Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 (3 cols): Direct Channels & Repaired Social Icons */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-bold">
              Canales Oficiales
            </h4>

            {/* Repaired WhatsApp Button */}
            <a
              id="footer-btn-whatsapp"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-xs transition-all shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chatear por WhatsApp</span>
            </a>

            {/* Repaired Social Icons */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] text-[#64748b] uppercase tracking-wider">
                Redes Sociales & Canales
              </div>
              <div className="flex items-center gap-2">
                <a
                  id="footer-social-instagram"
                  href={contactConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#141822] hover:bg-[#1d2332] text-[#9ca3af] hover:text-[#ebd3b0] border border-[#252c3d] rounded-xs transition-colors flex items-center gap-2 text-xs"
                  title="Instagram oficial de Levit Inmobiliaria"
                >
                  <Instagram className="w-4 h-4 text-[#c5a880]" />
                  <span className="text-[11px]">Instagram</span>
                </a>

                <a
                  id="footer-social-facebook"
                  href={contactConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#141822] hover:bg-[#1d2332] text-[#9ca3af] hover:text-[#ebd3b0] border border-[#252c3d] rounded-xs transition-colors flex items-center gap-2 text-xs"
                  title="Facebook oficial de Levit Inmobiliaria"
                >
                  <Facebook className="w-4 h-4 text-[#c5a880]" />
                  <span className="text-[11px]">Facebook</span>
                </a>
              </div>
            </div>

            <button
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 text-[11px] text-[#64748b] hover:text-[#c5a880] transition-colors pt-2"
            >
              <Settings2 className="w-3 h-3" />
              <span>Verificar canales de contacto del cliente</span>
            </button>
          </div>
        </div>

        {/* Legal & Regulatory Argentine Notice (CUCICBA / Ley 5859 CABA) */}
        <div className="py-8 border-b border-[#141822] text-[11px] text-[#64748b] leading-relaxed space-y-2">
          <div className="flex items-center gap-2 text-[#9ca3af]">
            <ShieldCheck className="w-4 h-4 text-[#c5a880]" />
            <strong className="text-white">Aviso Legal Inmobiliario (CABA):</strong>
          </div>
          <p>
            En cumplimiento de la Ley 5859 de la Ciudad Autónoma de Buenos Aires: Se encuentra prohibido cobrar comisiones inmobiliarias y gastos de gestoría de informes a los inquilinos que sean personas físicas para los casos de alquiler de vivienda única. El monto máximo de comisión a cobrar a los propietarios será el equivalente al cuatro con quince centésimos por ciento (4,15%) del valor total del respectivo contrato.
          </p>
          <p>
            Todas las operaciones inmobiliarias son objeto de intermediación y conclusión por parte de los corredores matriculados de Levit Inmobiliaria.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#525f75]">
          <p>© {new Date().getFullYear()} Levit Inmobiliaria • Florida 860, Local 70, Microcentro, CABA. Todos los derechos reservados.</p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#9ca3af] hover:text-[#c5a880] transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
