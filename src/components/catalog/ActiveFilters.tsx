import { FilterState, SortOption } from "@/types";
import { SPECIALTIES, STYLES, PRICE_RANGES } from "@/data/filters";

interface ActiveFiltersProps {
  filters: FilterState;
  sortBy: SortOption;
  total: number;
  onRemoveCountry: (v: string) => void;
  onRemoveSpecialty: (v: string) => void;
  onRemoveStyle: (v: string) => void;
  onRemovePrice: (v: string) => void;
  onSortChange: (v: SortOption) => void;
}

function Tag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-sand-100 text-sand-700 text-xs font-sans px-3 py-1.5">
      {label}
      <button onClick={onRemove} className="hover:text-charcoal transition-colors" aria-label={`Retirer ${label}`}>
        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "rating",   label: "Mieux notés" },
  { value: "name",     label: "Nom A-Z" },
  { value: "founded",  label: "Plus anciens" },
  { value: "projects", label: "Plus de projets" },
];

export default function ActiveFilters({
  filters, sortBy, total,
  onRemoveCountry, onRemoveSpecialty, onRemoveStyle, onRemovePrice, onSortChange,
}: ActiveFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-sand-200">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-sans text-sm text-sand-500">{total} fabricant{total > 1 ? "s" : ""}</span>

        {filters.countries.map((v) => (
          <Tag key={v} label={v} onRemove={() => onRemoveCountry(v)} />
        ))}
        {filters.specialties.map((v) => (
          <Tag key={v} label={SPECIALTIES.find((s) => s.value === v)?.label ?? v} onRemove={() => onRemoveSpecialty(v)} />
        ))}
        {filters.styles.map((v) => (
          <Tag key={v} label={STYLES.find((s) => s.value === v)?.label ?? v} onRemove={() => onRemoveStyle(v)} />
        ))}
        {filters.priceRanges.map((v) => (
          <Tag key={v} label={PRICE_RANGES.find((p) => p.value === v)?.label ?? v} onRemove={() => onRemovePrice(v)} />
        ))}
      </div>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className="font-sans text-xs text-charcoal bg-cream border border-sand-200 px-3 py-2 focus:outline-none focus:border-sand-400 cursor-pointer"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
