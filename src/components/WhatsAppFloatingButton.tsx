import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { ContactConfig } from '../types';

interface WhatsAppFloatingButtonProps {
  contactConfig: ContactConfig;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ contactConfig }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getWhatsAppUrl = () => {
    const text = 'Hola Levit Inmobiliaria, me comunico desde el botón flotante de la web.';
    return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      id="floating-whatsapp-container"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip Label */}
      <div
        className={`hidden sm:flex items-center gap-2 px-3.5 py-2 bg-[#12151f] text-white text-xs rounded-sm border border-[#2c374d] shadow-xl transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-medium text-[#ebd3b0]">Atención Directa:</span>
        <span className="text-[#9ca3af]">{contactConfig.whatsappDisplay}</span>
      </div>

      {/* Main Floating Action Button */}
      <a
        id="floating-whatsapp-btn"
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-2xl hover:shadow-[#25D366]/40 transition-all transform hover:scale-110 relative group"
        aria-label="Abrir chat de WhatsApp con Levit Inmobiliaria"
      >
        <MessageSquare className="w-7 h-7 fill-white" />
        {/* Pulse radar wave */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none opacity-75" />
      </a>
    </div>
  );
};
