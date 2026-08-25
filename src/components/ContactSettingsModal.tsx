import React, { useState } from 'react';
import { ContactConfig } from '../types';
import { X, Check, Save, RotateCcw, MessageSquare, Phone, Mail, Instagram, Facebook, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { INITIAL_CONTACT_CONFIG } from '../data/levitData';

interface ContactSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ContactConfig;
  onSave: (newConfig: ContactConfig) => void;
}

export const ContactSettingsModal: React.FC<ContactSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [formConfig, setFormConfig] = useState<ContactConfig>(config);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formConfig);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleReset = () => {
    setFormConfig(INITIAL_CONTACT_CONFIG);
  };

  const testWhatsAppUrl = `https://wa.me/${formConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hola Levit Inmobiliaria, prueba de enlace real de WhatsApp desde el sitio web.'
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07090e]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#12151f] border border-[#273247] rounded-sm shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#202738] bg-[#161a26]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#c5a880]" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Verificación & Ajuste de Canales de Contacto
              </h3>
              <p className="text-[11px] text-[#9ca3af]">
                Configuración del número real de WhatsApp, email y redes oficiales
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#9ca3af] hover:text-white bg-[#1c212e] rounded-xs"
            aria-label="Cerrar ventana de configuración"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="p-3.5 bg-[#171c28] border border-[#29354a] rounded-xs text-xs text-[#cbd5e1] leading-relaxed">
            <strong className="text-[#ebd3b0]">Canales reparados:</strong> En la versión anterior los enlaces de WhatsApp y redes apuntaban a <code className="text-[#c5a880]">#</code>. Aquí puede ingresar los datos exactos del cliente para que todos los botones de la web funcionen en tiempo real.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* WhatsApp Digits */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-semibold flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>WhatsApp (Dígitos para wa.me)</span>
              </label>
              <input
                type="text"
                value={formConfig.whatsappNumber}
                onChange={(e) =>
                  setFormConfig({ ...formConfig, whatsappNumber: e.target.value.replace(/\D/g, '') })
                }
                placeholder="Ej: 5491143128899"
                className="w-full bg-[#0d0f15] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880] font-mono"
              />
              <span className="text-[10px] text-[#718096]">Formato internacional: 549 + código de área + número</span>
            </div>

            {/* WhatsApp Display */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>WhatsApp (Texto visible en pantalla)</span>
              </label>
              <input
                type="text"
                value={formConfig.whatsappDisplay}
                onChange={(e) => setFormConfig({ ...formConfig, whatsappDisplay: e.target.value })}
                placeholder="Ej: +54 9 11 4312-8899"
                className="w-full bg-[#0d0f15] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-semibold flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>Email Oficial</span>
              </label>
              <input
                type="email"
                value={formConfig.email}
                onChange={(e) => setFormConfig({ ...formConfig, email: e.target.value })}
                placeholder="info@levitinmobiliaria.com.ar"
                className="w-full bg-[#0d0f15] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
              />
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>Dirección Física</span>
              </label>
              <input
                type="text"
                value={formConfig.address}
                onChange={(e) => setFormConfig({ ...formConfig, address: e.target.value })}
                placeholder="Florida 860, Local 70"
                className="w-full bg-[#0d0f15] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Instagram URL */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-semibold flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>Enlace Instagram</span>
              </label>
              <input
                type="url"
                value={formConfig.instagramUrl}
                onChange={(e) => setFormConfig({ ...formConfig, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/levitinmobiliaria"
                className="w-full bg-[#0d0f15] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
              />
            </div>

            {/* Facebook URL */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-semibold flex items-center gap-1.5">
                <Facebook className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>Enlace Facebook</span>
              </label>
              <input
                type="url"
                value={formConfig.facebookUrl}
                onChange={(e) => setFormConfig({ ...formConfig, facebookUrl: e.target.value })}
                placeholder="https://facebook.com/levitinmobiliaria"
                className="w-full bg-[#0d0f15] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
              />
            </div>
          </div>

          {/* Live Link Test Box */}
          <div className="p-3 bg-[#151924] border border-[#232b3d] rounded-xs flex items-center justify-between">
            <span className="text-xs text-[#94a3b8]">Probar enlace directo configurado:</span>
            <a
              href={testWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#c5a880] hover:text-white font-medium"
            >
              <span>Abrir chat de prueba</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-[#202738]">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#9ca3af] hover:text-white bg-[#181c26] rounded-xs border border-[#273247]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer Valores</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-[#cbd5e1] hover:text-white bg-[#1a202d] rounded-xs"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0b0d12] bg-[#c5a880] hover:bg-[#dfc299] rounded-xs shadow-md"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-950" />
                    <span>Guardado</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Aplicar Cambios</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
