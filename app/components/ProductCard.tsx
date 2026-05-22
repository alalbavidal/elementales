import Image from "next/image";
import Link from "next/link";
import { urlFor } from "../lib/sanity.image";
import type { Product } from "../lib/sanity.queries";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];
  const imageUrl = image ? urlFor(image).width(700).height(875).fit("crop").url() : null;

  return (
    <Link href={`/store/${product.slug.current}`} className="group block">
      {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-bg" style={{ position: "relative" }}>        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${!product.available ? "opacity-50" : ""}`}
          />
        ) : (
          <div className="w-full h-full bg-muted/20" />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-text/0 group-hover:bg-text/10 transition-colors duration-300" />

        {/* Out of stock badge */}
        {!product.available && (
          <span className="absolute top-4 left-4 bg-accent text-white font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] px-3 py-1.5">
            Agotado
          </span>
        )}

        {/* "Ver pieza" label on hover */}
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface text-accent font-sans text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap">
          Ver pieza
        </span>
      </div>

      {/* Info */}
      <div className="pt-4 pb-2">
        <h2 className="font-heading text-xl leading-snug text-text">{product.name}</h2>
        {product.description && (
          <p className="mt-1 font-sans text-sm text-muted line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}
        <p className="mt-3 font-sans text-sm font-medium text-accent tracking-wide">
          {product.price} €
        </p>
      </div>
    </Link>
  );
}
