import { PLATFORM_PRICING, ENTERPRISE_TIER } from "@/data/config";
import Link from "next/link";

export const metadata = { title: "Preise — Klarwerk Digital" };

const FEATURE_ICON: Record<string, string> = {
  true: "✓",
  false: "–",
};

function PlanCard({
  tier,
}: {
  tier: (typeof PLATFORM_PRICING)[0];
}) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-6 h-full transition-all ${
        tier.highlighted
          ? "border-violet-500/40 bg-gradient-to-b from-violet-950/40 to-[#0d1627] shadow-xl shadow-violet-500/10"
          : "border-white/[0.07] bg-[#0d1627]"
      }`}
    >
      {tier.highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-300 bg-violet-600 px-3 py-1 rounded-full">
            ⭐ Beliebt
          </span>
        </div>
      )}

      {(tier as { badge?: string }).badge && !tier.highlighted && (
        <div className="mb-3">
          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
            {(tier as { badge?: string }).badge}
          </span>
        </div>
      )}

      <div className="mb-5">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{tier.name}</p>
        <div className="flex items-end gap-1">
          <span className="text-3xl font-bold text-white">
            {tier.price === 0 ? "Kostenlos" : `${tier.price} €`}
          </span>
          {tier.price > 0 && (
            <span className="text-sm text-slate-500 mb-1">/Monat</span>
          )}
        </div>
        {tier.priceYearly && tier.price > 0 && (
          <p className="text-xs text-slate-600 mt-1">
            oder ab {tier.priceYearly} €/Monat bei Jahresabo
          </p>
        )}
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">{tier.description}</p>
      </div>

      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 bg-white/[0.05] border border-white/[0.07] rounded-xl px-3 py-1.5">
          <span className="text-amber-400">⚡</span>
          {tier.credits} KI-Credits / Monat
        </div>
      </div>

      <ul className="space-y-2.5 flex-1 mb-6">
        {tier.features.map((f) => (
          <li
            key={f.text}
            className={`flex items-start gap-2.5 text-xs ${
              f.included ? "text-slate-300" : "text-slate-600"
            }`}
          >
            <span
              className={`shrink-0 font-bold text-sm leading-none mt-0.5 ${
                f.included ? "text-emerald-400" : "text-slate-700"
              }`}
            >
              {f.included ? "✓" : "–"}
            </span>
            {f.text}
          </li>
        ))}
      </ul>

      <Link
        href={tier.ctaHref}
        className={`flex items-center justify-center h-10 rounded-xl text-sm font-semibold transition-all ${
          tier.highlighted
            ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:opacity-90 shadow-lg shadow-violet-500/20"
            : tier.price === 0
            ? "border border-white/[0.1] text-slate-300 hover:text-white hover:border-white/[0.18]"
            : "border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10 transition-colors"
        }`}
      >
        {tier.cta}
      </Link>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Preise</p>
          <h1 className="text-4xl font-bold text-white mb-4">Transparent. Flexibel. Fair.</h1>
          <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
            Ein Plan für alle Klarwerk-Tools. Starte kostenlos, upgrade jederzeit.
            Keine Mindestlaufzeit, keine versteckten Gebühren.
          </p>
        </div>

        {/* Main pricing grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start mb-10">
          {PLATFORM_PRICING.map((tier) => (
            <PlanCard key={tier.id} tier={tier} />
          ))}
        </div>

        {/* Enterprise */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0d1627] p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🏗️</span>
                <h3 className="text-lg font-bold text-white">{ENTERPRISE_TIER.name}</h3>
                <span className="text-xs font-medium text-slate-500 border border-white/[0.07] px-2 py-0.5 rounded-full">
                  auf Anfrage
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-4 max-w-xl">{ENTERPRISE_TIER.description}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {ENTERPRISE_TIER.features.map((f) => (
                  <div key={f.text} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="text-emerald-400 shrink-0">✓</span>
                    {f.text}
                  </div>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <Link
                href={ENTERPRISE_TIER.ctaHref}
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-white/[0.12] text-white text-sm font-semibold hover:border-white/[0.22] hover:bg-white/[0.03] transition-all whitespace-nowrap"
              >
                {ENTERPRISE_TIER.cta}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* FAQ note */}
        <div className="mt-10 text-center">
          <p className="text-xs text-slate-600">
            Alle Preise zzgl. gesetzlicher MwSt. · Zahlung per Kreditkarte oder SEPA-Lastschrift ·{" "}
            <Link href="/datenschutz" className="text-slate-500 hover:text-slate-400 transition-colors">
              Datenschutz
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
