import { VEYRA_SCOUT_PRICING, KLARWERK_CRM_PRICING } from "@/data/pricing";
import PricingCard from "@/components/ui/PricingCard";

export const metadata = { title: "Preise — Klarwerk Digital" };

const SECTIONS = [
  {
    id: "veyra-scout",
    icon: "📊",
    name: "Veyra Scout · Marktanalyse",
    color: "bg-emerald-500/10",
    tiers: VEYRA_SCOUT_PRICING,
  },
  {
    id: "klarwerk-crm",
    icon: "👥",
    name: "Klarwerk CRM",
    color: "bg-violet-500/10",
    tiers: KLARWERK_CRM_PRICING,
  },
];

export default function PricingPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Preise</p>
          <h1 className="text-4xl font-bold text-white mb-4">Transparent. Flexibel. Fair.</h1>
          <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
            Starte kostenlos und wechsle das Paket jederzeit. Keine Mindestlaufzeit, keine versteckten Gebühren.
          </p>
        </div>

        {SECTIONS.map((section) => (
          <div key={section.id} className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-8 h-8 rounded-lg ${section.color} flex items-center justify-center text-lg`}>
                {section.icon}
              </div>
              <h2 className="text-lg font-bold text-white">{section.name}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
              {section.tiers.map((tier) => (
                <PricingCard key={tier.id} tier={tier} />
              ))}
            </div>
          </div>
        ))}

        {/* Coming soon */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-lg">🏗️</div>
            <h2 className="text-lg font-bold text-white">Velora One · ERP</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/[0.05] text-slate-500 font-medium">Coming Soon</span>
          </div>
          <div className="rounded-2xl border border-white/[0.06] bg-[#0d1627] p-8 text-center">
            <p className="text-slate-500 text-sm">Preise werden bekannt gegeben, wenn das Produkt verfügbar ist.</p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-600 mt-10">
          Alle Preise zzgl. gesetzlicher MwSt. · Zahlung per Kreditkarte oder SEPA-Lastschrift
        </p>
      </div>
    </div>
  );
}
