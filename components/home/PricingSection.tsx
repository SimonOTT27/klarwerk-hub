import { VEYRA_SCOUT_PRICING } from "@/data/pricing";
import PricingCard from "@/components/ui/PricingCard";
import Link from "next/link";

export default function PricingSection() {
  return (
    <section id="pricing" className="px-6 py-20 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            Preise · Veyra Scout
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Transparent. Flexibel. Fair.
          </h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
            Starte kostenlos und wechsle das Paket jederzeit — ohne Mindestlaufzeit,
            ohne versteckte Gebühren.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start mt-6">
          {VEYRA_SCOUT_PRICING.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>

        <p className="text-center text-xs text-slate-600 mt-8">
          Alle Preise zzgl. gesetzlicher MwSt. · Monatlich kündbar ·{" "}
          <Link href="/datenschutz" className="hover:text-slate-400 transition-colors">
            Datenschutz
          </Link>
        </p>
      </div>
    </section>
  );
}
