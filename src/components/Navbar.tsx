import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, MapPin, Clock, Menu, X, Settings2, ArrowUpRight } from 'lucide-react';
import { ContactConfig } from '../types';

interface NavbarProps {
  contactConfig: ContactConfig;
  onOpenSettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ contactConfig, onOpenSettings }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate if currently open in Argentina Time (UTC-3), Mon-Fri 12:00 - 18:00
  useEffect(() => {
    const checkSchedule = () => {
      try {
        const now = new Date();
        // Convert to Argentina time (UTC-3)
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const argDate = new Date(utc - (3 * 3600000));
        const day = argDate.getDay(); // 0 = Sunday, 1-5 = Mon-Fri, 6 = Sat
        const hour = argDate.getHours();
        const minutes = argDate.getMinutes();
        const currentDecTime = hour + minutes / 60;

        const isWeekday = day >= 1 && day <= 5;
        const isDuringHours = currentDecTime >= 12 && currentDecTime < 18;
        setIsOpenNow(isWeekday && isDuringHours);
      } catch {
        setIsOpenNow(true);
      }
    };
    checkSchedule();
    const interval = setInterval(checkSchedule, 60000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: 'Trayectoria', href: '#trayectoria' },
    { label: 'Estadísticas', href: '#estadisticas' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Propiedades', href: '#propiedades' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const getWhatsAppUrl = (text?: string) => {
    const message = encodeURIComponent(text || 'Hola Levit Inmobiliaria, me comunico desde su sitio web.');
    return `https://wa.me/${contactConfig.whatsappNumber}?text=${message}`;
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0b0d12]/90 backdrop-blur-md border-b border-[#222733] py-3 shadow-2xl'
          : 'bg-gradient-to-b from-[#0b0d12]/95 via-[#0b0d12]/70 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand / Logo */}
          <a
            id="brand-logo"
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-sm bg-[#181c26] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] group-hover:border-[#c5a880] transition-colors shadow-inner">
              <span className="font-serif-title font-bold text-xl tracking-wider">L</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif-title text-xl font-bold tracking-widest text-white group-hover:text-[#ebd3b0] transition-colors leading-none">
                LEVIT
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#9ca3af] uppercase mt-1">
                Inmobiliaria • Florida 860
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                id={`nav-${link.href.replace('#', '')}`}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#9ca3af] hover:text-[#ebd3b0] font-medium transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[1px] after:bg-[#c5a880] after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Status indicator */}
            <div
              id="office-status-pill"
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141822] border border-[#222733] text-[11px] text-[#cbd5e1]"
              title={contactConfig.schedule}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500'
                }`}
              />
              <span>{isOpenNow ? 'Abierto ahora (12–18hs)' : 'Atención Lun a Vie 12–18hs'}</span>
            </div>

            {/* Direct WhatsApp CTA Button */}
            <a
              id="navbar-whatsapp-cta"
              href={getWhatsAppUrl('Hola Levit Inmobiliaria, me comunico desde la web para realizar una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-semibold uppercase tracking-wider rounded-sm shadow-md transition-all transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Directo</span>
            </a>

            {/* Quick config modal trigger */}
            <button
              id="btn-open-settings"
              onClick={onOpenSettings}
              title="Verificar o ajustar datos de contacto del cliente"
              className="p-2 text-[#9ca3af] hover:text-white bg-[#141822] border border-[#222733] rounded-sm hover:border-[#c5a880]/50 transition-colors"
            >
              <Settings2 className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-[#c5a880] text-[#0b0d12] rounded-sm"
              title="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white bg-[#141822] border border-[#222733] rounded-sm"
              aria-label="Abrir menú de navegación"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-[#222733] bg-[#0f121a] p-4 rounded-md space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex items-center gap-2 pb-2 text-xs text-[#9ca3af] border-b border-[#222733]">
              <Clock className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>{isOpenNow ? 'Abierto hoy (12 a 18 hs)' : 'Horario: Lun a Vie 12 a 18 hs'}</span>
            </div>
            <div className="flex items-center gap-2 pb-2 text-xs text-[#9ca3af] border-b border-[#222733]">
              <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>Florida 860, Local 70, CABA</span>
            </div>

            <div className="grid grid-cols-2 gap-2 py-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-xs uppercase tracking-wider text-[#cbd5e1] hover:text-white hover:bg-[#181c26] rounded-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={getWhatsAppUrl('Hola Levit Inmobiliaria, me comunico desde el menú de la web.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#c5a880] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-sm text-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chatear por WhatsApp ({contactConfig.whatsappDisplay})</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSettings();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#181c26] text-[#9ca3af] hover:text-white text-xs border border-[#272d3b] rounded-sm"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Configuración de Datos de Contacto</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
