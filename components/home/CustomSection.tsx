import Link from "next/link";

const EXAMPLES = [
  { icon: "🗂️", text: "CRM das automatisch Follow-ups plant" },
  { icon: "📦", text: "Lager- & Auftragsverwaltung auf Knopfdruck" },
  { icon: "🌐", text: "Kundenportal mit Login und Dokumenten" },
  { icon: "📊", text: "Reporting-Dashboard für dein Team" },
  { icon: "⚙️", text: "Interne Tools & Prozessautomatisierung" },
  { icon: "🔗", text: "Schnittstellen zu deinen bestehenden Systemen" },
];

export default function CustomSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 via-[#0d1627] to-indigo-950/30 p-10 sm:p-14 relative overflow-hidden">
          {/* Glow */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="flex flex-col lg:flex-row lg:items-center gap-10">
              <div className="flex-1">
                <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">
                  Individuelle Entwicklung
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                  Kein Standard-Tool passt?<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                    Wir bauen es für dich.
                  </span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-md">
                  Du hast spezifische Abläufe, besondere Anforderungen oder willst ein System das
                  exakt zu deinem Unternehmen passt — wir setzen es um. Beschreib uns deine
                  Vorstellung, wir melden uns innerhalb von 24 Stunden.
                </p>
                <Link
                  href="/anfrage"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Projekt anfragen
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>

              <div className="lg:w-72 grid grid-cols-1 gap-2">
                {EXAMPLES.map((ex) => (
                  <div key={ex.text} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
                    <span className="text-lg shrink-0">{ex.icon}</span>
                    <span className="text-xs text-slate-300">{ex.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
