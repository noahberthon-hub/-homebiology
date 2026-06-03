import { Suspense } from "react";
import type { Metadata } from "next";
import CatalogClient from "./CatalogClient";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Parcourez notre sélection de fabricants de mobilier artisanal du monde entier.",
};

export default function CatalogPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="bg-sand-50 border-b border-sand-200">
        <div className="container-main py-12 md:py-16">
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-forest-600 mb-4">
            Catalogue
          </p>
          <h1 className="font-serif font-light text-4xl md:text-5xl text-charcoal">
            Fabricants du monde entier
          </h1>
          <p className="font-sans text-base text-sand-600 mt-4 max-w-2xl">
            {`10 ateliers soigneusement sélectionnés dans 10 pays. Filtrez par pays, spécialité, style ou budget pour trouver l'artisan qui correspond à votre projet.`}
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="container-main py-12 font-sans text-sand-400">Chargement…</div>}>
        <CatalogClient />
      </Suspense>
    </div>
  );
}
