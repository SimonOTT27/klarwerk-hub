import Link from "next/link";
import type { PricingTier } from "@/data/pricing";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  tier: PricingTier;
}

export default function PricingCard({ tier }: PricingCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border flex flex-col transition-all duration-300",
        tier.highlighted
          ? "border-indigo-500/50 bg-gradient-to-b from-indigo-950/60 to-[#0d1627] shadow-xl shadow-indigo-500/10"
          : "border-white/[0.07] bg-[#0d1627] hover:border-white/[0.12]"
      )}
    >
      {tier.highlighted && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg">
            ⭐ Beliebt
          </span>
        </div>
      )}

      <div className="p-7 flex-1">
        <h3 className="text-lg font-bold text-white mb-1">{tier.name}</h3>
        <p className="text-slate-500 text-sm mb-6">{tier.description}</p>

        <div className="flex items-end gap-1 mb-8">
          <span className="text-4xl font-bold text-white">
            {tier.price === 0 ? "0" : tier.price}
          </span>
          <span className="text-slate-400 mb-1.5 text-sm">€ / Monat</span>
        </div>

        <ul className="space-y-3">
          {tier.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5">
              {f.included ? (
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className={cn("text-sm", f.included ? "text-slate-300" : "text-slate-600")}>
                {f.text}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-7 pt-0">
        <Link
          href={tier.ctaHref}
          className={cn(
            "flex items-center justify-center w-full h-10 rounded-xl text-sm font-semibold transition-all",
            tier.highlighted
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:opacity-90"
              : "border border-white/[0.1] text-slate-300 hover:border-white/20 hover:text-white"
          )}
        >
          {tier.cta}
        </Link>
      </div>
    </div>
  );
}
