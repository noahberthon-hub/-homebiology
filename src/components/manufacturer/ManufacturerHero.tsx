import Image from "next/image";
import { Manufacturer } from "@/types";
import CountryFlag from "@/components/ui/CountryFlag";
import StarRating from "@/components/ui/StarRating";
import Badge from "@/components/ui/Badge";
import { PRICE_RANGE_LABELS, PRICE_RANGE_SYMBOLS } from "@/lib/utils";
import { SPECIALTIES } from "@/data/filters";

interface ManufacturerHeroProps {
  manufacturer: Manufacturer;
}

export default function ManufacturerHero({ manufacturer: m }: ManufacturerHeroProps) {
  const primaryImage = m.images.find((img) => img.isPrimary) ?? m.images[0];

  return (
    <div className="relative h-[50vh] md:h-[60vh] min-h-[400px] overflow-hidden">
      <Image
        src={primaryImage.src}
        alt={primaryImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />

      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
        <div className="container-main">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <CountryFlag countryCode={m.countryCode} countryName={m.country} showName size="md" className="[&_span]:text-sand-300 [&_span]:text-sm" />
                <span className="font-sans text-xs text-sand-400">·</span>
                <span className="font-sans text-sm text-sand-300">{m.city}</span>
                <span className="font-sans text-xs text-sand-400">·</span>
                <span className="font-sans text-sm text-sand-300">Fondé en {m.founded}</span>
              </div>
              <h1 className="font-serif font-light text-cream"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                {m.name}
              </h1>
              <StarRating rating={m.rating} reviewCount={m.reviewCount} size="md" className="[&_span]:text-sand-300" />
            </div>

            <div className="flex flex-wrap gap-2">
              {m.specialty.slice(0, 3).map((s) => (
                <Badge key={s} className="bg-cream/15 text-cream border border-cream/20">
                  {SPECIALTIES.find((sp) => sp.value === s)?.label ?? s}
                </Badge>
              ))}
              <Badge className="bg-cream/15 text-cream border border-cream/20">
                {PRICE_RANGE_SYMBOLS[m.priceRange]} {PRICE_RANGE_LABELS[m.priceRange]}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
