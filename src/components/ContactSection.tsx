import React, { useState, useEffect } from 'react';
import { ContactConfig, QueryType, ContactFormData } from '../types';
import { MessageSquare, Send, CheckCircle2, Phone, Mail, MapPin, Clock, Building2, Calendar, FileText, Sparkles } from 'lucide-react';

interface ContactSectionProps {
  contactConfig: ContactConfig;
  selectedQueryType: QueryType;
  onQueryTypeChange: (type: QueryType) => void;
  prefilledPropertyCode?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  contactConfig,
  selectedQueryType,
  onQueryTypeChange,
  prefilledPropertyCode,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    queryType: selectedQueryType,
    fullName: '',
    email: '',
    phone: '',
    message: '',
    propertyCode: prefilledPropertyCode || '',
    propertyType: 'departamento',
    preferredTime: '14:00 a 16:00 hs',
    locationInterest: 'Microcentro / CABA',
  });

  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      queryType: selectedQueryType,
      propertyCode: prefilledPropertyCode || prev.propertyCode,
    }));
  }, [selectedQueryType, prefilledPropertyCode]);

  const queryTypeLabels: Record<QueryType, { label: string; desc: string; icon: React.ReactNode }> = {
    general: {
      label: 'Consulta General',
      desc: 'Asesoramiento inmobiliario general o inquietudes comerciales',
      icon: <MessageSquare className="w-4 h-4" />,
    },
    propiedad: {
      label: 'Consulta por Propiedad',
      desc: 'Información específica sobre un inmueble publicado',
      icon: <Building2 className="w-4 h-4" />,
    },
    tasacion: {
      label: 'Solicitar Tasación',
      desc: 'Valuación profesional sin cargo de su inmueble',
      icon: <FileText className="w-4 h-4" />,
    },
    visita: {
      label: 'Coordinar Visita',
      desc: 'Agendar una visita presencial a una unidad disponible',
      icon: <Calendar className="w-4 h-4" />,
    },
  };

  const generateWhatsAppMessage = () => {
    let msg = `Hola Levit Inmobiliaria, me comunico desde la web.\n\n`;
    msg += `*Tipo de trámite:* ${queryTypeLabels[formData.queryType].label}\n`;
    msg += `*Nombre:* ${formData.fullName || 'No especificado'}\n`;
    msg += `*Teléfono:* ${formData.phone || 'No especificado'}\n`;
    msg += `*Email:* ${formData.email || 'No especificado'}\n`;

    if (formData.queryType === 'propiedad' && formData.propertyCode) {
      msg += `*Propiedad ref:* ${formData.propertyCode}\n`;
    }
    if (formData.queryType === 'tasacion') {
      msg += `*Tipo de inmueble:* ${formData.propertyType}\n`;
      msg += `*Ubicación/Barrio:* ${formData.locationInterest}\n`;
    }
    if (formData.queryType === 'visita') {
      msg += `*Horario preferido:* ${formData.preferredTime}\n`;
    }

    if (formData.message) {
      msg += `\n*Mensaje/Detalle:* ${formData.message}`;
    }

    return msg;
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = generateWhatsAppMessage();
    const waUrl = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert('Por favor complete su nombre y teléfono de contacto.');
      return;
    }
    const code = `LEV-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceCode(code);
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="py-24 bg-[#0b0d12] border-t border-[#1c2230] relative text-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-[#1c2230]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              06 / Comunicación & Consultas
            </span>
            <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2">
              Canales directos de atención
            </h2>
          </div>
          <p className="text-sm text-[#94a3b8] max-w-md font-light leading-relaxed">
            Elija el tipo de consulta para recibir respuesta prioritaria de nuestros corredores matriculados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (5 cols): Office Details, Direct WhatsApp & Phone */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-serif-title text-2xl font-bold text-white">
                Levit Inmobiliaria
              </h3>
              <p className="text-sm text-[#94a3b8] font-light leading-relaxed">
                Atención presencial en nuestra oficina histórica de calle Florida, y canales digitales con respuesta directa en horario comercial.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              {/* WhatsApp Card */}
              <a
                id="contact-box-whatsapp"
                href={`https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(
                  'Hola Levit Inmobiliaria, me comunico desde la sección de contacto.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#141824] hover:bg-[#191f2f] border border-[#273247] hover:border-[#c5a880]/50 rounded-sm flex items-start gap-4 transition-all group shadow-md"
              >
                <div className="p-3 bg-[#c5a880] text-[#0b0d12] rounded-xs shrink-0 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-[11px] uppercase tracking-widest text-[#9ca3af] font-semibold">
                    Canal Principal WhatsApp
                  </div>
                  <div className="text-base font-bold text-white group-hover:text-[#ebd3b0] transition-colors">
                    {contactConfig.whatsappDisplay}
                  </div>
                  <div className="text-xs text-[#718096]">
                    Atención directa sin bots automáticos
                  </div>
                </div>
              </a>

              {/* Physical Office Card */}
              <div className="p-4 bg-[#12151e] border border-[#202738] rounded-sm flex items-start gap-4">
                <div className="p-3 bg-[#1a202d] text-[#c5a880] rounded-xs shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#9ca3af] font-semibold">
                    Dirección en Microcentro
                  </div>
                  <div className="text-sm font-bold text-white">
                    {contactConfig.address}
                  </div>
                  <div className="text-xs text-[#828fa3]">
                    {contactConfig.addressDetails}
                  </div>
                </div>
              </div>

              {/* Schedule Card */}
              <div className="p-4 bg-[#12151e] border border-[#202738] rounded-sm flex items-start gap-4">
                <div className="p-3 bg-[#1a202d] text-[#c5a880] rounded-xs shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#9ca3af] font-semibold">
                    Horario de Atención
                  </div>
                  <div className="text-sm font-bold text-white">
                    {contactConfig.schedule}
                  </div>
                  <div className="text-xs text-[#828fa3]">
                    Reuniones y visitas coordinadas con anticipación
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-4 bg-[#12151e] border border-[#202738] rounded-sm flex items-start gap-4">
                <div className="p-3 bg-[#1a202d] text-[#c5a880] rounded-xs shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#9ca3af] font-semibold">
                    Correo Electrónico
                  </div>
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="text-sm font-bold text-white hover:text-[#ebd3b0] transition-colors"
                  >
                    {contactConfig.email}
                  </a>
                  <div className="text-xs text-[#828fa3]">
                    Consultas institucionales y documentación
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Segmented Inquiry Form */}
          <div className="lg:col-span-7 bg-[#12151e] border border-[#202738] p-6 sm:p-10 rounded-sm shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-[#1b2a22] border border-[#2e523f] text-[#86efac] flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#c5a880] tracking-widest px-3 py-1 bg-[#191f2c] rounded-xs border border-[#29344a]">
                    EXPEDIENTE: {referenceCode}
                  </span>
                  <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-white">
                    Consulta Recibida con Éxito
                  </h3>
                  <p className="text-sm text-[#94a3b8] max-w-md mx-auto leading-relaxed">
                    Hemos registrado su solicitud de{' '}
                    <strong className="text-white">
                      {queryTypeLabels[formData.queryType].label}
                    </strong>
                    . Un martillero matriculado de Levit Inmobiliaria se comunicará al {formData.phone} a la brevedad.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      const msg = generateWhatsAppMessage();
                      window.open(
                        `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`,
                        '_blank'
                      );
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-xs"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Reenviar a WhatsApp Directo</span>
                  </button>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 bg-[#181d29] hover:bg-[#222938] text-white text-xs font-medium uppercase tracking-wider rounded-xs border border-[#273247]"
                  >
                    Nueva Consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                {/* Segmented Selector (4 types from Levit original model) */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-widest text-white font-bold block">
                    Seleccione el Tipo de Consulta
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['general', 'propiedad', 'tasacion', 'visita'] as QueryType[]).map((type) => {
                      const info = queryTypeLabels[type];
                      const isSelected = selectedQueryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          id={`btn-query-type-${type}`}
                          onClick={() => onQueryTypeChange(type)}
                          className={`p-3 rounded-xs border text-left flex flex-col justify-between gap-2 transition-all ${
                            isSelected
                              ? 'bg-[#1a202e] border-[#c5a880] text-white shadow-md'
                              : 'bg-[#151824] border-[#22293a] text-[#8e9bb0] hover:text-[#cbd5e1]'
                          }`}
                        >
                          <div className={isSelected ? 'text-[#c5a880]' : 'text-[#64748b]'}>
                            {info.icon}
                          </div>
                          <div className="text-[11px] font-bold uppercase tracking-wider leading-tight">
                            {info.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic fields based on query type */}
                {selectedQueryType === 'propiedad' && (
                  <div className="p-4 bg-[#161a26] border border-[#242d40] rounded-xs space-y-2">
                    <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                      Código o Título de la Propiedad
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: LEV-MC-860 o Florida 860 oficina"
                      value={formData.propertyCode}
                      onChange={(e) => setFormData({ ...formData, propertyCode: e.target.value })}
                      className="w-full bg-[#10131d] border border-[#273247] px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                )}

                {selectedQueryType === 'tasacion' && (
                  <div className="p-4 bg-[#161a26] border border-[#242d40] rounded-xs grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                        Tipo de Inmueble
                      </label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                        className="w-full bg-[#10131d] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                      >
                        <option value="departamento">Departamento</option>
                        <option value="oficina">Oficina Comercial</option>
                        <option value="local">Local a la calle / Galería</option>
                        <option value="casa">Casa / Piso</option>
                        <option value="terreno">Terreno / Lote</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                        Ubicación aproximada
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Recoleta, Florida al 800, etc."
                        value={formData.locationInterest}
                        onChange={(e) => setFormData({ ...formData, locationInterest: e.target.value })}
                        className="w-full bg-[#10131d] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                  </div>
                )}

                {selectedQueryType === 'visita' && (
                  <div className="p-4 bg-[#161a26] border border-[#242d40] rounded-xs space-y-2">
                    <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                      Franja Horaria de Preferencia (Horario oficina: 12 a 18 hs)
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#10131d] border border-[#273247] px-3 py-2 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                    >
                      <option value="12:00 a 14:00 hs">Mediodía (12:00 a 14:00 hs)</option>
                      <option value="14:00 a 16:00 hs">Tarde temprana (14:00 a 16:00 hs)</option>
                      <option value="16:00 a 18:00 hs">Tarde (16:00 a 18:00 hs)</option>
                    </select>
                  </div>
                )}

                {/* Base Contact Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Su nombre"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#10131d] border border-[#273247] px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej: 11 4312-8899"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#10131d] border border-[#273247] px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#10131d] border border-[#273247] px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-[#cbd5e1] font-medium block">
                    Mensaje o Detalle Adicional
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describa brevemente su requerimiento, características buscadas o datos del inmueble a tasar..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#10131d] border border-[#273247] px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-[#c5a880] resize-none"
                  />
                </div>

                {/* Dual Action CTAs: Send via WhatsApp (Primary) or Web Form */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#c5a880] hover:bg-[#dfc299] text-[#0b0d12] text-xs font-bold uppercase tracking-wider rounded-xs transition-all shadow-md transform hover:-translate-y-0.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Enviar a WhatsApp Directo</span>
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#181c26] hover:bg-[#222838] text-white text-xs font-medium uppercase tracking-wider rounded-xs border border-[#2b354a] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-[#c5a880]" />
                    <span>Enviar por Web</span>
                  </button>
                </div>

                <p className="text-[11px] text-[#64748b] text-center sm:text-left">
                  Al enviar la consulta, sus datos serán tratados con estricta confidencialidad bajo la Ley 25.326.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
