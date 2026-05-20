import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "../../../lib/sanity.queries";
import { urlFor } from "../../../lib/sanity.image";
import ProductGallery from "../../../components/ProductGallery";
import ContactButton from "../../../components/ContactButton";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const products = await getAllProducts();
    return products.map((p) => ({ slug: p.slug.current }));
  } catch {
    return [];
  }
}

type Props = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  let product = null;
  try {
    product = await getProductBySlug(slug);
  } catch {
    product = null;
  }

  if (!product) notFound();

  const images = (product.images ?? []).map((img) => ({
    url: urlFor(img).width(900).height(1125).fit("crop").url(),
    alt: product.name,
  }));

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <Link
        href="/store"
        className="inline-flex items-center gap-2 font-sans text-sm text-muted hover:text-text transition-colors duration-150 mb-12"
      >
        <span aria-hidden>←</span> Volver a la colección
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Gallery */}
        <ProductGallery images={images} video={product.video} />

        {/* Info panel */}
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="font-heading text-4xl lg:text-5xl text-text leading-tight">
              {product.name}
            </h1>
            <div className="mt-4 w-8 h-px bg-accent" />
          </div>

          <p className="font-sans text-2xl font-medium text-accent">{product.price} €</p>

          {product.description && (
            <p className="font-sans text-base text-muted leading-relaxed">{product.description}</p>
          )}

          {/* Availability */}
          {!product.available && (
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Agotado
            </p>
          )}

          {/* WhatsApp button */}
          {product.available && <ContactButton productName={product.name} />}

          {/* Legal disclaimer */}
          <p className="font-sans text-xs text-muted leading-relaxed border-t border-muted/20 pt-6">
            Las piezas son objetos de colección artesanales. Cada ejemplar es único e irrepetible.
            No se trata de juguetes; no apto para menores de 14 años. Las fotografías pueden
            presentar ligeras variaciones respecto al producto final debido a la naturaleza
            artesanal de las obras.
          </p>
        </div>
      </div>
    </main>
  );
}
