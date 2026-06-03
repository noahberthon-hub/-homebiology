"use client";

import { useState } from "react";
import Image from "next/image";
import { ManufacturerImage } from "@/types";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: ManufacturerImage[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (images.length === 0) return null;

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        className="relative aspect-[16/10] overflow-hidden cursor-zoom-in bg-sand-100"
        onClick={() => setLightbox(true)}
      >
        <Image
          src={images[active].src}
          alt={images[active].alt}
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover transition-opacity duration-300"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-square overflow-hidden bg-sand-100 border-2 transition-colors",
                i === active ? "border-charcoal" : "border-transparent hover:border-sand-300"
              )}
            >
              <Image src={img.src} alt={img.alt} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-4 right-4 text-cream/60 hover:text-cream"
            onClick={() => setLightbox(false)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3]">
            <Image
              src={images[active].src}
              alt={images[active].alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </div>
  );
}
