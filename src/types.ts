export type OperationType = 'todas' | 'venta' | 'alquiler' | 'alquiler_temporario';
export type PropertyCategory = 'todas' | 'departamento' | 'oficina' | 'local' | 'casa' | 'cochera';

export interface Property {
  id: string;
  code: string;
  title: string;
  operation: 'venta' | 'alquiler' | 'alquiler_temporario';
  category: 'departamento' | 'oficina' | 'local' | 'casa' | 'cochera';
  neighborhood: string;
  zone: 'CABA' | 'GBA Norte' | 'GBA Sur' | 'GBA Oeste';
  address: string;
  priceUSD?: number;
  priceARS?: number;
  expensesARS?: number;
  coveredAreaM2: number;
  totalAreaM2: number;
  rooms: number;
  bedrooms?: number;
  bathrooms: number;
  description: string;
  highlights: string[];
  imageUrl: string;
  images: string[];
  featured?: boolean;
  orientation?: string;
  disposition?: 'Frente' | 'Contrafrente' | 'Interno' | 'Lateral';
}

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  features: string[];
  steps: { step: string; title: string; desc: string }[];
  ctaLabel: string;
  whatsappPreset: string;
}

export interface ZoneItem {
  id: string;
  name: string;
  tag: string;
  type: string;
  description: string;
  typicalUnits: string;
  strategicValue: string;
  connectivity: string;
}

export type QueryType = 'general' | 'propiedad' | 'tasacion' | 'visita';

export interface ContactFormData {
  queryType: QueryType;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  propertyCode?: string;
  propertyType?: string;
  preferredTime?: string;
  locationInterest?: string;
}

export interface ContactConfig {
  phoneDisplay: string;
  phoneDigits: string; // for tel: links
  whatsappNumber: string; // digits e.g. 5491143128899
  whatsappDisplay: string;
  email: string;
  address: string;
  addressDetails: string;
  schedule: string;
  instagramUrl: string;
  facebookUrl: string;
  googleMapsUrl: string;
}
