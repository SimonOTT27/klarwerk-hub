import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

export default function ProductGrid() {
  return (
    <section id="products" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            Unsere Produkte
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Alle Tools auf einen Blick
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Starte mit dem Tool, das du jetzt brauchst — und erweitere dein Klarwerk-Paket,
            wenn dein Unternehmen wächst.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
