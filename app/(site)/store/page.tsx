import { getAllProducts, type Product } from "../../lib/sanity.queries";
import ProductGrid from "../../components/ProductGrid";
import FloatingRunes from "../../components/FloatingRunes";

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
    <main className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative">

      {/* Runas flotantes — componente cliente separado */}
      <FloatingRunes />

      {/* Page header */}
      <header className="mb-16 text-center relative">
        <span className="font-sans text-xs tracking-[0.4em] text-moss italic mb-5 block
                         flex items-center justify-center gap-3">
          <span className="w-8 h-px bg-gradient-to-r from-transparent -moss block" />
          Artesanía Encantada
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-sage block" />
        </span>

        <h1 className="font-heading text-5xl md:text-7xl text-earth leading-[1.1] mb-1
                       [text-shadow:0_0_60px_rgba(192,216,96,0.15)]">
          Seres Mágicos
        </h1>
        <p className="font-heading text-xl md:text-3xl text-sage italic mb-5 tracking-wide">
          del Bosque y la Leyenda
        </p>
        <p className="font-sans text-base md:text-lg text-muted leading-relaxed italic
                       font-light max-w-lg mx-auto mb-6">
          Duendes, hadas y criaturas mitológicas esculpidas a mano en cerámica fría.
          Cada pieza guarda en su interior una historia y una energía singular.
        </p>

        {/* Separador con gema */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="w-14 h-px bg-gradient-to-r from-transparent via-sage-glow to-transparent" />
          <span className="w-1.5 h-1.5 bg-moss rounded-none rotate-45 inline-block" />
          <span className="w-2 h-2 bg-sage-glow rounded-none rotate-45 inline-block
                           animate-[gemPulse_2s_ease-in-out_infinite]" />
          <span className="w-1.5 h-1.5 bg-moss rounded-none rotate-45 inline-block" />
          <span className="w-14 h-px bg-gradient-to-l from-transparent via-sage-glow to-transparent" />
        </div>
      </header>

      {/* Stats bar */}
      {products.length > 0 && (
        <div className="flex justify-between items-center flex-wrap gap-4 mb-10
                         border border-olive/20 rounded-lg px-5 py-3
                         bg-surface/40 backdrop-blur-sm">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-sage">{available}</span>{" "}
            {available === 1 ? "pieza disponible" : "piezas disponibles"} ·{" "}
            {products.length} en total
          </p>
          <div className="flex gap-2">
            <span className="text-xs italic text-cream border border-cream
                             bg-moss/50 px-3 py-1 rounded-full">
              Hecho a mano
            </span>
            
          </div>
        </div>
      )}

      {/* Grid */}
      {products.length === 0 ? (
        <div className="text-center py-24">
          <div className="inline-flex items-center justify-center w-20 h-20
                           rounded-full bg-olive/10 border border-moss/20 mb-6">
            <span className="text-3xl">🧚</span>
          </div>
          <p className="font-heading text-muted text-xl italic mb-2">
            Pronto llegarán nuevas criaturas...
          </p>
          <p className="text-muted/60 text-sm mb-8">
            El bosque prepara sus maravillas
          </p>
          <button className="btn-primary mt-2">Volver al inicio</button>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}

      {/* Footer */}
      <footer className="mt-24 pt-8 text-center">
        <div className="inline-flex items-center gap-3 text-olive/40 text-sm">
          <span>✦</span>
          <span className="w-12 h-px bg-gradient-to-r from-transparent via-olive to-transparent" />
          <span className="text-moss italic text-xs tracking-widest uppercase">
            Cada pieza es única
          </span>
          <span className="w-12 h-px bg-gradient-to-l from-transparent via-olive to-transparent" />
          <span>✦</span>
        </div>
      </footer>
    </main>
  );
}