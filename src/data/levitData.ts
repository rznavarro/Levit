import { Property, ServiceDetail, ZoneItem, ContactConfig } from '../types';

export const INITIAL_CONTACT_CONFIG: ContactConfig = {
  phoneDisplay: "(011) 4312-8899",
  phoneDigits: "+541143128899",
  whatsappNumber: "5491143128899",
  whatsappDisplay: "+54 9 11 4312-8899",
  email: "info@levitinmobiliaria.com.ar",
  address: "Florida 860, Local 70",
  addressDetails: "Galería Florida, Microcentro, CABA (entre Paraguay y Av. Córdoba)",
  schedule: "Lunes a Viernes de 12:00 a 18:00 hs",
  instagramUrl: "https://instagram.com/levitinmobiliaria",
  facebookUrl: "https://facebook.com/levitinmobiliaria",
  googleMapsUrl: "https://maps.google.com/?q=Florida+860+CABA+Buenos+Aires"
};

export const LEVIT_STATS = [
  {
    number: "+20",
    unit: "Años",
    label: "Experiencia en el mercado",
    detail: "Trayectoria ininterrumpida asesorando operaciones comerciales y residenciales en el corazón de Buenos Aires."
  },
  {
    number: "+100",
    unit: "Inmuebles",
    label: "Cartera activa y en gestión",
    detail: "Selección rigurosa de oficinas corporativas, departamentos residenciales, locales y propiedades en renta."
  },
  {
    number: "100%",
    unit: "Directo",
    label: "Trato personalizado",
    detail: "Atención directa con martilleros matriculados. Sin intermediarios anónimos ni respuestas automatizadas."
  },
  {
    number: "CABA & GBA",
    unit: "Cobertura",
    label: "Alcance metropolitano",
    detail: "Especialistas en Microcentro, Corredor Norte porteño y zonas residenciales de Gran Buenos Aires."
  }
];

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "alquileres",
    number: "01",
    title: "Alquileres Tradicionales y Temporarios",
    subtitle: "Rentas seguras para propietarios y espacios ideales para inquilinos",
    summary: "Gestionamos alquileres comerciales y residenciales tradicionales de 2 a 3 años, así como unidades amobladas temporarias para empresas, diplomáticos y estadías intermedias.",
    description: "Con más de dos décadas en el epicentro comercial de la Ciudad de Buenos Aires, conocemos a fondo los requerimientos de inquilinos y las garantías que protegen al propietario. Realizamos un filtro crediticio y de solvencia riguroso, redactamos contratos bajo la normativa vigente y garantizamos transacciones ordenadas.",
    features: [
      "Filtro exhaustivo de garantías (propietarias, seguros de caución avalados)",
      "Gestión de alquileres temporarios amoblados (corporativos y turismo)",
      "Inventario fotográfico y acta notarial de entrega de llaves",
      "Asesoramiento impositivo y contractual actualizado a la normativa argentina"
    ],
    steps: [
      { step: "01", title: "Evaluación & Tasación de Canon", desc: "Fijación del valor óptimo de alquiler según el mercado real de la zona." },
      { step: "02", title: "Publicación & Difusión Selectiva", desc: "Fotografía profesional y publicación en portales líderes y red propia de clientes." },
      { step: "03", title: "Calificación del Inquilino", desc: "Análisis financiero, verificación de garantías y referencias laborales/comerciales." },
      { step: "04", title: "Firma & Entrega Llaves", desc: "Contrato personalizado, certificación de firmas e inventario detallado." }
    ],
    ctaLabel: "Consultar por Alquileres",
    whatsappPreset: "Hola Levit Inmobiliaria, me interesa consultar sobre el servicio de ALQUILER (poner en alquiler o buscar una propiedad en renta)."
  },
  {
    id: "compra-venta",
    number: "02",
    title: "Compra y Venta de Inmuebles",
    subtitle: "Asesoramiento legal, técnico y comercial de principio a fin",
    summary: "Acompañamiento integral en operaciones de compraventa en CABA y GBA, resguardando el capital del cliente con máxima transparencia jurídica.",
    description: "Comprar o vender un inmueble es una decisión patrimonial crucial. En Levit Inmobiliaria auditamos la documentación registral previa (títulos, inhibiciones, estados parcelarios), negociamos las mejores condiciones de cierre y coordinamos con escribanías para una escrituración sin sobresaltos.",
    features: [
      "Auditoría previa de títulos y antecedentes dominiales",
      "Estrategia de posicionamiento de precio para venta en tiempo óptimo",
      "Coordinación de visitas calificadas con personal de la inmobiliaria",
      "Acompañamiento en reserva, boleto de compraventa y firma de escritura"
    ],
    steps: [
      { step: "01", title: "Inspección & Diagnóstico", desc: "Revisión documental y estado físico del inmueble para certificar viabilidad." },
      { step: "02", title: "Plan de Comercialización", desc: "Fijación del precio de oferta, material visual y presentación a inversores." },
      { step: "03", title: "Negociación & Reserva", desc: "Recepción de ofertas formales por escrito con respaldo de seña." },
      { step: "04", title: "Cierre & Escrituración", desc: "Intervención notarial, liquidación de gastos y entrega de posesión definitiva." }
    ],
    ctaLabel: "Consultar por Compra/Venta",
    whatsappPreset: "Hola Levit Inmobiliaria, me comunico para consultar sobre COMPRA / VENTA de un inmueble en Buenos Aires."
  },
  {
    id: "tasaciones",
    number: "03",
    title: "Tasaciones Profesionales Sin Cargo",
    subtitle: "Valuación real de mercado sustentada en operaciones concretas",
    summary: "Conozca el valor real y competitivo de su propiedad en el mercado actual sin compromiso comercial.",
    description: "Una tasación acertada es la base del éxito de cualquier operación. No aplicamos fórmulas teóricas genéricas: analizamos valores de cierre efectivos en la misma manzana, la tipología edilicia, el metraje cubierto/descubierto, la luminosidad, el estado de conservación y las expensas.",
    features: [
      "Tasación presencial o con relevamiento técnico detallado",
      "Informe con valores comparativos de oferta y de cierre real",
      "Sin costo ni obligación contractual para el propietario",
      "Respuesta ágil en menos de 48 horas hábiles"
    ],
    steps: [
      { step: "01", title: "Contacto & Datos Previos", desc: "Recepción de ubicación, metraje y características generales de la unidad." },
      { step: "02", title: "Visita Técnica In Situ", desc: "Relevamiento de terminaciones, estado estructural, orientación y entorno." },
      { step: "03", title: "Análisis Comparativo", desc: "Cruce de datos con operaciones registradas en el barrio en los últimos 90 días." },
      { step: "04", title: "Entrega del Dictamen", desc: "Presentación del informe de tasación con rango de precio sugerido." }
    ],
    ctaLabel: "Solicitar Tasación Sin Cargo",
    whatsappPreset: "Hola Levit Inmobiliaria, quisiera solicitar una TASACIÓN SIN CARGO para una propiedad ubicada en..."
  },
  {
    id: "administracion",
    number: "04",
    title: "Administración Integral de Alquileres",
    subtitle: "Tranquilidad absoluta para el propietario y gestión puntual de cobros",
    summary: "Servicio llave en mano: cobranza mensual, liquidación, seguimiento de impuestos/expensas y mantenimiento preventivo.",
    description: "Despreocúpese de los vencimientos y la relación cotidiana. Levit Inmobiliaria asume el cobro puntual del canon locativo, audita el pago de servicios (Aysa, Edenor/Edesur, ABL) y expensas, gestiona reparaciones con profesionales de confianza y media en cualquier requerimiento del consorcio.",
    features: [
      "Cobro y depósito puntual de alquileres con liquidación digital",
      "Control estricto de comprobantes de expensas, ABL y suministros",
      "Gestión ágil de mantenimiento menor con proveedores verificados",
      "Renovación de contratos o restitución ordenada del inmueble"
    ],
    steps: [
      { step: "01", title: "Recepción de la Unidad", desc: "Firma del poder o convenio de administración e inventario inicial." },
      { step: "02", title: "Ciclo Mensual de Cobranza", desc: "Recaudación del canon locativo y verificación de boletas de servicios." },
      { step: "03", title: "Liquidación al Propietario", desc: "Transferencia bancaria directa con detalle contable transparente." },
      { step: "04", title: "Soporte Continuo", desc: "Atención de contingencias, arreglos y seguimiento del estado del inmueble." }
    ],
    ctaLabel: "Consultar por Administración",
    whatsappPreset: "Hola Levit Inmobiliaria, tengo propiedades en alquiler y quisiera información sobre su servicio de ADMINISTRACIÓN INTEGRAL."
  }
];

export const ZONES_DATA: ZoneItem[] = [
  {
    id: "microcentro",
    name: "Microcentro & San Nicolás",
    tag: "Nuestra Sede Central",
    type: "Comercial, Oficinas y Renta",
    description: "El epicentro histórico, financiero e institucional de la República Argentina. Zona de alta densidad de oficinas corporativas, estudios profesionales, locales peatonales en Florida y Lavalle, y proyectos de reconversión residencial moderna.",
    typicalUnits: "Oficinas en semipisos, plantas libres corporativas, locales comerciales sobre peatonales y monoambientes/2 ambientes con alta rentabilidad.",
    strategicValue: "Conectividad total mediante 6 líneas de Subte (A, B, C, D, E), Metrobus 9 de Julio y cercanía a nodos de Retiro.",
    connectivity: "Subte A, B, C, D, E • Metrobus 9 de Julio • Metrobus del Bajo • Terminal Retiro a 8 minutos"
  },
  {
    id: "recoleta",
    name: "Recoleta & Retiro",
    tag: "Patrimonio & Prestigio",
    type: "Residencial Premium & Diplomático",
    description: "Elegancia arquitectónica clásica de estilo francés, avenidas arboladas (Alvear, Quintana, Santa Fe) y embajadas. Una de las zonas más estables en cotización en dólares por metro cuadrado del país.",
    typicalUnits: "Departamentos de estilo con techos altos, semipisos clásicos con dependencia, pisos exclusivos y cocheras en edificios consolidados.",
    strategicValue: "Zona de altísima demanda para compra patrimonial y alquiler diplomático/temporario de primera línea.",
    connectivity: "Líneas D y H • Av. del Libertador • Av. Santa Fe • Acceso rápido a autopista Illia"
  },
  {
    id: "palermo-belgrano",
    name: "Palermo & Belgrano",
    tag: "Corredor Norte Residencial",
    type: "Vanguardia, Verde y Renta Joven",
    description: "Palermo (Soho, Hollywood, Chico) y Belgrano (R, C, Barrancas) combinan polos gastronómicos, diseño, espacios verdes emblemáticos y desarrollos modernos con amenities de categoría.",
    typicalUnits: "Unidades de 1 a 4 ambientes en torres con amenities (pileta, SUM, seguridad 24hs), lofts y casas en pasajes residenciales.",
    strategicValue: "Rendimiento óptimo en alquiler temporario en dólares y revalorización constante en reventas.",
    connectivity: "Línea D • Ferrocarril Mitre • Metrobus Cabildo/Norte • Ciclovías integradas"
  },
  {
    id: "puerto-madero",
    name: "Puerto Madero & Corredor GBA Norte",
    tag: "Exclusividad & Expansión",
    type: "Corporativo AAA & Barrios Cerrados",
    description: "Desde los diques más modernos de la ciudad hasta el corredor ribereño de Vicente López, Olivos y San Isidro. Ideales para empresas multinacionales y familias que buscan calidad de vida.",
    typicalUnits: "Diques con vista al río, oficinas AAA con certificación sustentable y residencias unifamiliares en el norte del conurbano.",
    strategicValue: "Máxima seguridad perimetral, infraestructura de vanguardia y cotización de referencia en dólares.",
    connectivity: "Paseo del Bajo • Autopista Panamericana • Tren de la Costa • Helipuertos y accesos fluviales"
  }
];

export const SAMPLE_PROPERTIES: Property[] = [
  {
    id: "prop-01",
    code: "LEV-MC-860",
    title: "Oficina Corporativa en Calle Florida con Vista Abierta",
    operation: "alquiler",
    category: "oficina",
    neighborhood: "Microcentro",
    zone: "CABA",
    address: "Florida al 800 (esq. Paraguay)",
    priceUSD: 850,
    priceARS: 950000,
    expensesARS: 120000,
    coveredAreaM2: 110,
    totalAreaM2: 115,
    rooms: 4,
    bathrooms: 2,
    disposition: "Frente",
    description: "Excelente semipiso para oficina o estudio profesional en edificio emblemático de calle Florida. Cuenta con recepción, gran sala de reuniones, 3 despachos privados, kitchinette equipada y doble batería de baños. Aire acondicionado central, pisos de parquet hidrolaqueado y luminosidad excepcional.",
    highlights: ["Seguridad y conserjería", "3 despachos privados", "Sala de directorio", "Aire central frío/calor", "A pasos de Galería Florida"],
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true
  },
  {
    id: "prop-02",
    code: "LEV-REC-210",
    title: "Semipiso Clásico Francés de Categoría en Recoleta",
    operation: "venta",
    category: "departamento",
    neighborhood: "Recoleta",
    zone: "CABA",
    address: "Av. Quintana y Callao",
    priceUSD: 340000,
    expensesARS: 210000,
    coveredAreaM2: 165,
    totalAreaM2: 175,
    rooms: 5,
    bedrooms: 3,
    bathrooms: 3,
    disposition: "Frente",
    description: "Impecable residencia de estilo con detalles de época conservados: molduras originales en techos, chimenea de mármol, pisos de roble de Eslavonia y balcones franceses. Palier privado, master suite con vestidor, cocina reciclada con isla y dependencia de servicio completa.",
    highlights: ["Palier privado", "Pisos de Roble de Eslavonia", "Cocina reciclada a nuevo", "Cochera fija cubierta", "Baulera individual"],
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true
  },
  {
    id: "prop-03",
    code: "LEV-PAL-450",
    title: "Moderno 2 Ambientes Amoblado Full Equipado en Palermo Soho",
    operation: "alquiler_temporario",
    category: "departamento",
    neighborhood: "Palermo",
    zone: "CABA",
    address: "Gurruchaga y Honduras",
    priceUSD: 720,
    expensesARS: 0,
    coveredAreaM2: 52,
    totalAreaM2: 58,
    rooms: 2,
    bedrooms: 1,
    bathrooms: 1,
    disposition: "Contrafrente",
    description: "Unidad amoblada con diseño contemporáneo pensada para estancias temporarias corporativas o nómadas digitales. Balcón aterrazado con vista a pulmón verde silencioso. Edificio con piscina en rooftop, laundry y parrilla. Incluye Wi-Fi de alta velocidad, expensas y servicios.",
    highlights: ["Totalmente amoblado y equipado", "Rooftop con piscina & solarium", "Contrato temporario flexible", "Wi-Fi y servicios incluidos"],
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true
  },
  {
    id: "prop-04",
    code: "LEV-LOC-120",
    title: "Local Comercial Estratégico en Galería Peatonal Florida",
    operation: "alquiler",
    category: "local",
    neighborhood: "Microcentro",
    zone: "CABA",
    address: "Florida 860",
    priceUSD: 650,
    priceARS: 750000,
    expensesARS: 65000,
    coveredAreaM2: 45,
    totalAreaM2: 45,
    rooms: 1,
    bathrooms: 1,
    disposition: "Interno",
    description: "Excelente local comercial en planta baja de transitada galería comercial sobre calle Florida. Doble vidriera de blindex con perfilería de acero inoxidable, piso de porcelanato de alto tránsito, depósito en entrepiso y baño propio. Ideal joyería, tecnología, servicios o indumentaria.",
    highlights: ["Doble vidriera de exposición", "Gran flujo peatonal diario", "Entrepiso para stock", "Seguridad permanente 24hs"],
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "prop-05",
    code: "LEV-BEL-330",
    title: "Piso Exclusivo 4 Ambientes con Terraza Propia en Belgrano R",
    operation: "venta",
    category: "departamento",
    neighborhood: "Belgrano",
    zone: "CABA",
    address: "Conesa y La Pampa",
    priceUSD: 420000,
    expensesARS: 280000,
    coveredAreaM2: 190,
    totalAreaM2: 230,
    rooms: 4,
    bedrooms: 3,
    bathrooms: 3,
    disposition: "Frente",
    description: "Piso entero de gran jerarquía en la zona residencial más arbolada de Belgrano R. Living comedor apaisado en L con salida a terraza privada con parrilla. Master suite con hidromasaje y vestidor doble. 2 cocheras cubiertas fijas en subsuelo.",
    highlights: ["Terraza privada con parrilla", "2 cocheras fijas en subsuelo", "Piso único con palier privado", "Calefacción por losa radiante individual"],
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
    ],
    featured: true
  },
  {
    id: "prop-06",
    code: "LEV-RET-105",
    title: "Departamento 3 Ambientes Luminoso Frente a Plaza San Martín",
    operation: "alquiler",
    category: "departamento",
    neighborhood: "Retiro",
    zone: "CABA",
    address: "Santa Fe al 700",
    priceUSD: 900,
    priceARS: 1050000,
    expensesARS: 160000,
    coveredAreaM2: 85,
    totalAreaM2: 90,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 2,
    disposition: "Frente",
    description: "Hermoso departamento señorial con vista panorámica a la vegetación de Plaza San Martín y el Palacio Paz. Techos de 3.20m de altura, cocina independiente totalmente renovada con comedor diario y lavadero separado. Edificio con estricta vigilancia.",
    highlights: ["Vista verde a Plaza San Martín", "Techos altos señoriales", "Excelente estado de conservación", "Cercanía inmediata a Subte C y E"],
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

export const EDITORIAL_STORY = {
  headline: "Dos décadas en el corazón financiero y patrimonial de Buenos Aires",
  quote: "En un mercado inmobiliario dinámico, el verdadero valor no reside únicamente en metros cuadrados, sino en la certeza jurídica, el conocimiento hiperlocal de la cuadra y el trato humano directo.",
  author: "Dirección General — Levit Inmobiliaria",
  locationBadge: "Florida 860, Local 70 • Galería Florida, CABA",
  paragraphs: [
    "Fundada con el compromiso de brindar un servicio inmobiliario basado en la integridad y el rigor técnico, Levit Inmobiliaria ha sido testigo y protagonista de la evolución urbana del microcentro porteño y sus corredores residenciales aledaños durante más de 20 años.",
    "Nuestra sede histórica en la emblemática calle Florida 860, en la Galería Florida, nos posiciona en el epicentro donde confluyen corporaciones, profesionales independientes, propietarios de edificios patrimoniales e inversores nacionales e internacionales.",
    "A diferencia de las plataformas masivas impersonales o las franquicias con rotación permanente, en Levit cada operación es gestionada de principio a fin por profesionales matriculados que conocen la historia de cada consorcio, el comportamiento real de los valores de cierre y el marco normativo vigente en la República Argentina.",
    "Ya sea para tasar sin costo un bien familiar, concretar una compraventa con escrituración segura, rentar una oficina corporativa o administrar una cartera de alquileres con puntualidad garantizada, nuestro propósito permanece intacto: ser su socio de máxima confianza en Buenos Aires."
  ]
};
