import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

export const metadata = { title: "Produkte — Klarwerk Digital" };

export default function ProductsPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            Produktübersicht
          </p>
          <h1 className="text-4xl font-bold text-white mb-4">
            Alle Klarwerk-Tools
          </h1>
          <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
            Wähle das Tool, das zu deiner aktuellen Phase passt. Jedes Produkt ist
            standalone nutzbar und lässt sich später einfach erweitern.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} size="large" />
          ))}
        </div>
      </div>
    </div>
  );
}
