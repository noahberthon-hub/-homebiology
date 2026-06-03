import Link from "next/link";
import { featuredManufacturers } from "@/data/manufacturers";
import ManufacturerCard from "@/components/catalog/ManufacturerCard";
import SectionHeader from "@/components/ui/SectionHeader";
export default function FeaturedManufacturers() {
  return (
    <section className="section-padding bg-sand-50">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader eyebrow="Featured selection" title="Spotlight Studios" subtitle="Four exceptional makers, four unique crafts, four corners of the world." />
          <Link href="/catalog" className="font-sans text-sm tracking-widest uppercase text-charcoal link-underline flex-shrink-0 self-end md:self-auto">View full catalogue →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredManufacturers.map((m) => (<ManufacturerCard key={m.id} manufacturer={m} />))}
        </div>
      </div>
    </section>
  );
}
