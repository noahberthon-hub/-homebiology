import { FurnitureSpecialty, FurnitureStyle, PriceRange } from "@/types";
export const SPECIALTIES: { value: FurnitureSpecialty; label: string }[] = [
  { value: "chairs",   label: "Chairs & Armchairs" },
  { value: "sofas",    label: "Sofas" },
  { value: "tables",   label: "Tables" },
  { value: "bedroom",  label: "Bedroom" },
  { value: "storage",  label: "Storage" },
  { value: "lighting", label: "Lighting" },
  { value: "outdoor",  label: "Outdoor" },
  { value: "custom",   label: "Bespoke" },
];
export const STYLES: { value: FurnitureStyle; label: string }[] = [
  { value: "scandinavian",  label: "Scandinavian" },
  { value: "industrial",    label: "Industrial" },
  { value: "contemporary",  label: "Contemporary" },
  { value: "traditional",   label: "Traditional" },
  { value: "artisan",       label: "Artisan" },
  { value: "minimalist",    label: "Minimalist" },
  { value: "rustic",        label: "Rustic" },
];
export const PRICE_RANGES: { value: PriceRange; label: string; description: string }[] = [
  { value: "budget",    label: "Accessible",   description: "< €500" },
  { value: "mid-range", label: "Mid-range",    description: "€500 – €2,000" },
  { value: "premium",   label: "Premium",      description: "€2,000 – €10,000" },
  { value: "luxury",    label: "Luxury",       description: "> €10,000" },
];
export const COUNTRIES = ["Norway","Italy","Japan","Colombia","Morocco","South Africa","Lithuania","Mexico","Portugal","Thailand"];
