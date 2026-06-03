import Image from "next/image";
import { Product } from "@/types";

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  if (!products.length) return null;

  return (
    <div className="space-y-6">
      <p className="font-sans text-xs tracking-widest uppercase text-sand-500">Créations phares</p>
      <div className="space-y-6">
        {products.map((product) => {
          const img = product.images[0];
          return (
            <div key={product.id} className="flex gap-5 border border-sand-200 p-5">
              {img && (
                <div className="relative w-28 h-20 flex-shrink-0 overflow-hidden bg-sand-100">
                  <Image src={img.src} alt={img.alt} fill sizes="112px" className="object-cover" />
                </div>
              )}
              <div className="flex-1 min-w-0 space-y-2">
                <h4 className="font-serif text-lg font-light text-charcoal">{product.name}</h4>
                <p className="font-sans text-xs leading-relaxed text-sand-500 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  <span className="font-sans text-xs text-sand-400">
                    Matières : {product.materials.join(", ")}
                  </span>
                  <span className="font-sans text-xs text-sand-400">
                    Délai : {product.leadTimeWeeks} semaine{product.leadTimeWeeks > 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
