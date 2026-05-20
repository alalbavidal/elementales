import { getAllProducts, type Product } from "../../lib/sanity.queries";
import ProductGrid from "../../components/ProductGrid";

export const revalidate = 60;

export default async function StorePage() {
  let products: Product[] = [];
  try {
    products = await getAllProducts();
  } catch {
    products = [];
  }

  const available = products.filter((p) => p.available).length;

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      {/* Page header */}
      <header className="mb-16 max-w-xl">
        <h1 className="font-heading text-5xl md:text-6xl text-text leading-none mb-6">Colección</h1>
        <p className="font-sans text-base text-muted leading-relaxed">
          Criaturas únicas, esculpidas a mano. Cada pieza es irrepetible.
        </p>
        <div className="mt-8 w-12 h-px bg-accent" />
      </header>

      {/* Product count */}
      {products.length > 0 && (
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted mb-8">
          {available} {available === 1 ? "pieza disponible" : "piezas disponibles"} ·{" "}
          {products.length} en total
        </p>
      )}

      {/* Grid */}
      {products.length === 0 ? (
        <p className="font-sans text-muted">No hay productos disponibles por el momento.</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </main>
  );
}
