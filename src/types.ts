export interface NavItem {
  id: string;
  label: string;
  href: string;
  isAction?: boolean;
}

export interface FeatureCard {
  id: string;
  icon: string;
  category: 'naturaleza' | 'deportes' | 'comunidad' | 'seguridad';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  bgImage?: string;
}

export interface BungalowOption {
  id: string;
  name: string;
  capacity: string;
  description: string;
  pricePerNight: string;
  features: string[];
  image: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: 'social' | 'deportes' | 'infantil' | 'piscina' | 'restaurante' | 'festivales';
  categoryLabel: string;
  icon: string;
  description: string;
  image: string;
  schedule: string;
  location: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'naturaleza' | 'deportes' | 'familia' | 'eventos' | 'gastronomia';
  categoryLabel: string;
  image?: string;
  caption: string;
  location?: string;
  colSpan?: string; // e.g. 'md:col-span-2', 'md:col-span-1'
  rowSpan?: string; // e.g. 'md:row-span-2', 'md:row-span-1'
  isSpecialCard?: boolean;
  specialIcon?: string;
  specialTitle?: string;
  specialDescription?: string;
  specialButtonText?: string;
}

export type ModalType = 'bungalow' | 'associate' | 'inquiry' | 'payments' | 'info' | 'all-activities' | 'gallery-lightbox' | null;
