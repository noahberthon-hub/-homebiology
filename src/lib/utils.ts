import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export const PRICE_RANGE_LABELS: Record<string, string> = {
  budget:     "Accessible",
  "mid-range":"Intermédiaire",
  premium:    "Premium",
  luxury:     "Luxe",
};

export const PRICE_RANGE_SYMBOLS: Record<string, string> = {
  budget:     "$",
  "mid-range":"$$",
  premium:    "$$$",
  luxury:     "$$$$",
};
