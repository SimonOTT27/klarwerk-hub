import Link from "next/link";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  size?: "default" | "large";
}

const statusLabel: Record<Product["status"], string> = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming Soon",
};

export default function ProductCard({ product, size = "default" }: ProductCardProps) {
  const isComingSoon = product.status === "coming-soon";

  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-white/[0.07] bg-[#0d1627] transition-all duration-300",
        "hover:border-white/[0.12] hover:bg-[#111e33]",
        size === "large" ? "p-8" : "p-6"
      )}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px at 0% 0%, ${product.colorHex}08 0%, transparent 60%)`,
        }}
      />

      {/* Status badge */}
      <div className="flex items-start justify-between mb-5">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
          style={{ backgroundColor: `${product.colorHex}15` }}
        >
          {product.icon}
        </div>
        <span
          className={cn(
            "text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide",
            product.status === "live"
              ? "bg-emerald-500/10 text-emerald-400"
              : product.status === "beta"
              ? "bg-blue-500/10 text-blue-400"
              : "bg-white/5 text-slate-500"
          )}
        >
          {statusLabel[product.status]}
        </span>
      </div>

      <p className="text-[11px] font-medium uppercase tracking-widest mb-1" style={{ color: product.colorHex }}>
        {product.category}
      </p>
      <h3 className={cn("font-bold text-white mb-2", size === "large" ? "text-xl" : "text-lg")}>
        {product.name}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        {product.description}
      </p>

      {isComingSoon ? (
        <span className="inline-flex items-center text-sm text-slate-500 gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-600 animate-pulse" />
          {product.cta}
        </span>
      ) : (
        <Link
          href={product.href}
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          style={{ color: product.colorHex }}
        >
          {product.cta}
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      )}
    </div>
  );
}
