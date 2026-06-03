import { Manufacturer } from "@/types";
import ManufacturerCard from "./ManufacturerCard";

interface ManufacturerGridProps {
  manufacturers: Manufacturer[];
}

export default function ManufacturerGrid({ manufacturers }: ManufacturerGridProps) {
  if (manufacturers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
        <svg className="w-12 h-12 text-sand-300" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <p className="font-serif text-xl text-sand-400">Aucun fabricant trouvé</p>
        <p className="font-sans text-sm text-sand-400">Essayez de modifier vos critères de recherche.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {manufacturers.map((m) => (
        <ManufacturerCard key={m.id} manufacturer={m} />
      ))}
    </div>
  );
}
