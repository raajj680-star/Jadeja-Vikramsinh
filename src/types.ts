export type PageRoute = 'home' | 'company' | 'founder' | 'products' | 'quality' | 'contact' | `product-${string}`;

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  price?: string;
  image: string;
  macroImage?: string;
  grade?: string;
  meshSize?: string;
  moisture?: string;
  carbonContent?: string;
  specifications?: TechnicalSpec[];
  applications: string[];
  packaging: string[];
  keyFeatures: string[];
  minOrderQuantity?: string;
}

export interface InquiryFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  destination: string;
  message: string;
}

export interface CompanyStat {
  value: string;
  label: string;
  detail?: string;
}
