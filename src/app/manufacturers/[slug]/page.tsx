import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { manufacturers, getManufacturerBySlug } from "@/data/manufacturers";
import ManufacturerHero from "@/components/manufacturer/ManufacturerHero";
import ProductGallery from "@/components/manufacturer/ProductGallery";
import ProductList from "@/components/manufacturer/ProductList";
import CertificationBadges from "@/components/manufacturer/CertificationBadges";
import ContactManufacturer from "@/components/manufacturer/ContactManufacturer";
import Badge from "@/components/ui/Badge";
import { STYLES } from "@/data/filters";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return manufacturers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const m = getManufacturerBySlug(params.slug);
  if (!m) return { title: "Fabricant introuvable" };
  return {
    title: m.name,
    description: m.description,
  };
}

export default function ManufacturerPage({ params }: PageProps) {
  const m = getManufacturerBySlug(params.slug);
  if (!m) notFound();

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="pt-20">
        <div className="container-main py-4 border-b border-sand-200">
          <nav className="flex items-center gap-2 font-sans text-xs text-sand-400">
            <Link href="/" className="hover:text-charcoal transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-charcoal transition-colors">Catalogue</Link>
            <span>/</span>
            <span className="text-charcoal">{m.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <ManufacturerHero manufacturer={m} />

      {/* Main content */}
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — description + products */}
          <div className="lg:col-span-3 space-y-12">
            {/* Description */}
            <div className="space-y-4">
              <p className="font-sans text-xs tracking-widest uppercase text-sand-500">À propos</p>
              <div className="prose prose-stone max-w-none font-sans text-sm leading-relaxed text-sand-600">
                {m.longDescription.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Styles */}
            <div className="space-y-3">
              <p className="font-sans text-xs tracking-widest uppercase text-sand-500">Styles</p>
              <div className="flex flex-wrap gap-2">
                {m.styles.map((s) => (
                  <Badge key={s}>{STYLES.find((st) => st.value === s)?.label ?? s}</Badge>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <CertificationBadges certifications={m.certifications} />

            {/* Key numbers */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-sand-200">
              <div className="text-center">
                <p className="font-serif text-2xl font-light text-charcoal">{m.founded}</p>
                <p className="font-sans text-xs text-sand-500 mt-1">Fondé en</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-2xl font-light text-charcoal">
                  {m.projectsCompleted.toLocaleString("fr-FR")}
                </p>
                <p className="font-sans text-xs text-sand-500 mt-1">Projets réalisés</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-2xl font-light text-charcoal">{m.rating}/5</p>
                <p className="font-sans text-xs text-sand-500 mt-1">Note moyenne</p>
              </div>
            </div>

            {/* Products */}
            <ProductList products={m.products} />

            {/* Gallery */}
            {m.images.length > 1 && (
              <div className="space-y-4">
                <p className="font-sans text-xs tracking-widest uppercase text-sand-500">Galerie</p>
                <ProductGallery images={m.images} />
              </div>
            )}
          </div>

          {/* Right — contact form */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-sand-50 border border-sand-200 p-6 space-y-6">
              <ContactManufacturer
                manufacturerName={m.name}
                manufacturerId={m.id}
              />
              {m.website && (
                <div className="pt-4 border-t border-sand-200">
                  <a
                    href={m.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-sand-500 hover:text-charcoal transition-colors link-underline"
                  >
                    Visiter le site officiel →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
