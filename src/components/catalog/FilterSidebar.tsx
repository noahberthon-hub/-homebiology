"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { FilterState } from "@/types";
import { SPECIALTIES, STYLES, PRICE_RANGES, COUNTRIES } from "@/data/filters";
import CountryFlag from "@/components/ui/CountryFlag";

const COUNTRY_CODES: Record<string, string> = {
  "Norway": "no", "Italy": "it", "Japan": "jp", "Colombia": "co",
  "Morocco": "ma", "South Africa": "za", "Lithuania": "lt",
  "Mexico": "mx", "Portugal": "pt", "Thailand": "th",
};

interface FilterSidebarProps {
  filters: FilterState;
  onToggle: (key: "country" | "specialty" | "style" | "price", value: string) => void;
  onClear: () => void;
  activeCount: number;
}

function AccordionSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-sand-200">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="font-sans text-xs tracking-widest uppercase text-charcoal">{title}</span>
        <svg
          className={cn("w-4 h-4 text-sand-400 transition-transform", open && "rotate-180")}
          fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {open && <div className="pb-4 space-y-2">{children}</div>}
    </div>
  );
}

function CheckItem({
  checked, onChange, label, icon,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  icon?: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={cn(
          "w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-colors",
          checked ? "border-charcoal bg-charcoal" : "border-sand-300 bg-cream group-hover:border-sand-400"
        )}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-cream" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        )}
      </span>
      {icon}
      <span className={cn("font-sans text-sm transition-colors", checked ? "text-charcoal font-medium" : "text-sand-600")}>
        {label}
      </span>
    </label>
  );
}

export default function FilterSidebar({ filters, onToggle, onClear, activeCount }: FilterSidebarProps) {
  return (
    <aside className="space-y-0">
      <div className="flex items-center justify-between mb-4">
        <span className="font-sans text-xs tracking-widest uppercase text-charcoal">Filtres</span>
        {activeCount > 0 && (
          <button onClick={onClear} className="font-sans text-xs text-sand-500 hover:text-charcoal transition-colors">
            Tout effacer ({activeCount})
          </button>
        )}
      </div>

      <AccordionSection title="Pays">
        {COUNTRIES.map((country) => (
          <CheckItem
            key={country}
            checked={filters.countries.includes(country)}
            onChange={() => onToggle("country", country)}
            label={country}
            icon={<CountryFlag countryCode={COUNTRY_CODES[country] ?? "un"} countryName={country} />}
          />
        ))}
      </AccordionSection>

      <AccordionSection title="Spécialité">
        {SPECIALTIES.map((s) => (
          <CheckItem
            key={s.value}
            checked={filters.specialties.includes(s.value)}
            onChange={() => onToggle("specialty", s.value)}
            label={s.label}
          />
        ))}
      </AccordionSection>

      <AccordionSection title="Style">
        {STYLES.map((s) => (
          <CheckItem
            key={s.value}
            checked={filters.styles.includes(s.value)}
            onChange={() => onToggle("style", s.value)}
            label={s.label}
          />
        ))}
      </AccordionSection>

      <AccordionSection title="Gamme de prix">
        {PRICE_RANGES.map((p) => (
          <CheckItem
            key={p.value}
            checked={filters.priceRanges.includes(p.value)}
            onChange={() => onToggle("price", p.value)}
            label={`${p.label} — ${p.description}`}
          />
        ))}
      </AccordionSection>
    </aside>
  );
}
