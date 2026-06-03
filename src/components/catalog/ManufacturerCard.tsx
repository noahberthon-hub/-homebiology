import Link from "next/link";
import Image from "next/image";
import { Manufacturer } from "@/types";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import CountryFlag from "@/components/ui/CountryFlag";
import { PRICE_RANGE_SYMBOLS } from "@/lib/utils";
import { SPECIALTIES } from "@/data/filters";

interface ManufacturerCardProps {
  manufacturer: Manufacturer;
}

export default function ManufacturerCard({ manufacturer: m }: ManufacturerCardProps) {
  const primaryImage = m.images.find((img) => img.isPrimary) ?? m.images[0];
  const specialtyLabel = SPECIALTIES.find((s) => s.value === m.specialty[0])?.label ?? m.specialty[0];

  return (
    <Link
      href={`/manufacturers/${m.slug}`}
      className="group block bg-cream border border-sand-200 hover:border-sand-300 transition-all duration-300 hover:shadow-card-hover"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Country flag overlay */}
        <div className="absolute top-3 left-3">
          <div className="bg-cream/90 backdrop-blur-sm px-2 py-1 flex items-center gap-1.5">
            <CountryFlag countryCode={m.countryCode} countryName={m.country} />
            <span className="font-sans text-xs text-charcoal">{m.city}</span>
          </div>
        </div>
        {/* Specialty badge */}
        <div className="absolute top-3 right-3">
          <Badge variant="forest" className="bg-cream/90 text-forest-700">
            {specialtyLabel}
          </Badge>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-xl font-light text-charcoal group-hover:text-sand-700 transition-colors">
            {m.name}
          </h3>
          <span className="font-sans text-sm text-sand-400 flex-shrink-0">
            {PRICE_RANGE_SYMBOLS[m.priceRange]}
          </span>
        </div>

        <p className="font-sans text-xs text-sand-500 leading-relaxed line-clamp-2">
          {m.description}
        </p>

        <div className="flex items-center justify-between pt-1">
          <StarRating rating={m.rating} reviewCount={m.reviewCount} />
          <span className="font-sans text-xs text-sand-400">
            {m.projectsCompleted.toLocaleString("fr-FR")} projets
          </span>
        </div>
      </div>
    </Link>
  );
}
