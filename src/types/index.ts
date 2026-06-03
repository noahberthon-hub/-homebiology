export type FurnitureSpecialty =
  | "chairs"
  | "sofas"
  | "tables"
  | "bedroom"
  | "lighting"
  | "storage"
  | "outdoor"
  | "custom";

export type FurnitureStyle =
  | "scandinavian"
  | "industrial"
  | "contemporary"
  | "traditional"
  | "artisan"
  | "minimalist"
  | "rustic";

export type PriceRange = "budget" | "mid-range" | "premium" | "luxury";

export type SortOption = "rating" | "name" | "founded" | "projects";

export interface Certification {
  name: string;
  year: number;
  issuer: string;
}

export interface ManufacturerImage {
  src: string;
  alt: string;
  isPrimary: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  images: ManufacturerImage[];
  materials: string[];
  leadTimeWeeks: number;
}

export interface Manufacturer {
  id: string;
  slug: string;
  name: string;
  country: string;
  countryCode: string;
  city: string;
  founded: number;
  specialty: FurnitureSpecialty[];
  styles: FurnitureStyle[];
  priceRange: PriceRange;
  description: string;
  longDescription: string;
  certifications: Certification[];
  images: ManufacturerImage[];
  products: Product[];
  contactEmail: string;
  website?: string;
  rating: number;
  reviewCount: number;
  projectsCompleted: number;
  isFeatured: boolean;
  tags: string[];
}

export interface FilterState {
  search: string;
  countries: string[];
  specialties: FurnitureSpecialty[];
  styles: FurnitureStyle[];
  priceRanges: PriceRange[];
  minRating: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  manufacturerId?: string;
  budgetRange?: string;
  timeline?: string;
}
