import Link from "next/link";
import AnalysisMockup from "@/components/ui/AnalysisMockup";

const FEATURES = [
  "Zielgruppenanalyse",
  "Wettbewerbsanalyse",
  "Chancenbewertung",
  "Risiken & Empfehlungen",
  "Positionierungsvorschläge",
  "PDF-Export (Starter+)",
];

export default function VeyraScoutSection() {
  return (
    <section className="px-6 py-20 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Mockup */}
          <div className="hidden lg:block order-last lg:order-first">
            <AnalysisMockup />
          </div>

          {/* Right: Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Jetzt verfügbar · 2 Analysen kostenlos
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
              Veyra Scout — deine Marktanalyse in wenigen Minuten
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Finde heraus, ob sich deine Geschäftsidee lohnt, wer deine Wettbewerber
              sind, welche Zielgruppen relevant sind und wie du dich am Markt
              positionieren kannst. KI-generiert, strukturiert, exportierbar.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-10">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/register"
                className="inline-flex items-center justify-center h-11 px-6 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-lg shadow-emerald-900/40"
              >
                Kostenlos testen
              </Link>
              <Link
                href="/products/veyra-scout"
                className="inline-flex items-center justify-center h-11 px-6 rounded-xl text-sm font-medium border border-emerald-500/20 text-emerald-400 hover:border-emerald-500/40 transition-colors"
              >
                Mehr erfahren →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
