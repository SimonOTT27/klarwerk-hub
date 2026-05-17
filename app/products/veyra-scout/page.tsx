import Link from "next/link";
import { VEYRA_SCOUT_PRICING } from "@/data/pricing";
import PricingCard from "@/components/ui/PricingCard";

export const metadata = {
  title: "Veyra Scout — KI-Marktanalyse | Klarwerk Digital",
  description: "Analysiere Märkte, Zielgruppen und Wettbewerber in wenigen Minuten mit KI.",
};

const FEATURE_SECTIONS = [
  {
    title: "Zielgruppenanalyse",
    description: "Verstehe, wer deine Kunden wirklich sind — primäre und sekundäre Zielgruppen, Schmerzpunkte und Kaufmotive.",
    icon: "🎯",
  },
  {
    title: "Wettbewerbsanalyse",
    description: "Identifiziere deine wichtigsten Wettbewerber, analysiere deren Stärken und Schwächen und finde deine Marktlücke.",
    icon: "🔍",
  },
  {
    title: "Chancenbewertung",
    description: "Veyra Scout bewertet Marktchancen nach Potenzial und Zeitrahmen — damit du weißt, wo du zuerst ansetzt.",
    icon: "📈",
  },
  {
    title: "SWOT-Analyse",
    description: "Vollständige Stärken-Schwächen-Chancen-Risiken-Analyse, strukturiert und klar aufbereitet.",
    icon: "⚡",
  },
  {
    title: "Positionierungsvorschläge",
    description: "USP, Kernbotschaft und Differenzierungsmerkmale — direkt einsetzbar für Marketing und Pitch.",
    icon: "🏆",
  },
  {
    title: "PDF-Export",
    description: "Professionelle Berichte als PDF für Präsentationen, Investoren oder dein Team. Verfügbar ab Starter.",
    icon: "📄",
  },
];

export default function VeyraScoutPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Hero */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Jetzt verfügbar · Kostenlos starten
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
            Veyra Scout
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Deine KI-gestützte Marktanalyse. Finde heraus, ob sich deine Geschäftsidee
            lohnt — in Minuten, nicht Wochen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center h-11 px-7 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              Kostenlos starten
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center h-11 px-7 rounded-xl text-sm font-medium border border-white/[0.1] text-slate-300 hover:text-white transition-colors"
            >
              Preise ansehen
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Was Veyra Scout analysiert</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_SECTIONS.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 hover:border-emerald-500/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-xl mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-white mb-2 text-sm">{f.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div>
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">Preispakete</h2>
            <p className="text-slate-400 text-sm">Monatlich kündbar. Kein Abo-Zwang.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {VEYRA_SCOUT_PRICING.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
