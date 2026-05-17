export default function AnalysisMockup() {
  return (
    <div className="relative w-full select-none">
      {/* Glow */}
      <div className="absolute inset-0 bg-emerald-600/10 rounded-3xl blur-2xl pointer-events-none" />

      <div className="relative rounded-2xl border border-emerald-500/15 bg-[#061410] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-5 pt-4 pb-3 border-b border-white/[0.05] bg-[#050f0c]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[8px] text-emerald-600 uppercase tracking-widest font-semibold mb-0.5">
                Klarwerk · Veyra Scout
              </p>
              <p className="text-[12px] font-bold text-white">SaaS-Tool für Freelancer</p>
            </div>
            <div className="w-16 h-5 rounded-md bg-emerald-600 flex items-center justify-center">
              <span className="text-white text-[8px] font-semibold">PDF Export</span>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {/* Score row */}
          <div className="flex gap-3">
            {[
              { label: "Marktpotenzial", value: 74, color: "#10b981" },
              { label: "Sicherheit", value: 81, color: "#10b981" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex-1 rounded-xl border border-emerald-500/15 bg-emerald-500/5 px-3 py-2.5"
              >
                <p className="text-[8px] text-slate-500 mb-1">{s.label}</p>
                <div className="flex items-end gap-1">
                  <span className="text-[22px] font-bold leading-none" style={{ color: s.color }}>
                    {s.value}
                  </span>
                  <span className="text-[9px] text-slate-600 mb-0.5">/100</span>
                </div>
                {/* Bar */}
                <div className="mt-2 h-1 rounded-full bg-white/[0.05]">
                  <div
                    className="h-1 rounded-full bg-emerald-500"
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-3">
            <p className="text-[8px] font-semibold text-emerald-600 uppercase tracking-wider mb-1.5">
              Zusammenfassung
            </p>
            <p className="text-[9px] text-slate-400 leading-relaxed">
              Der Markt für SaaS-Tools für Freelancer zeigt starkes Wachstum.
              Die Positionierung als All-in-One-Lösung bietet klare Differenzierung.
              [Annahme] Mittelfristig hohe Skalierbarkeit zu erwarten.
            </p>
          </div>

          {/* SWOT mini */}
          <div>
            <p className="text-[8px] font-semibold text-slate-500 uppercase tracking-wider mb-2">SWOT</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Stärken", items: ["Klarer USP", "Niedrige Einstiegshürde"], bg: "#052e16", border: "#166534" },
                { label: "Schwächen", items: ["Hoher Wettbewerb", "Kundenbindung schwierig"], bg: "#2d0a0a", border: "#7f1d1d" },
                { label: "Chancen", items: ["Remote-Trend wächst", "Integrationen möglich"], bg: "#0d1117", border: "#1e3a5f" },
                { label: "Risiken", items: ["Große Player expandieren"], bg: "#1a1200", border: "#713f12" },
              ].map((q) => (
                <div
                  key={q.label}
                  className="rounded-lg p-2.5"
                  style={{ background: q.bg, border: `1px solid ${q.border}40` }}
                >
                  <p className="text-[7.5px] font-bold uppercase tracking-wide mb-1.5" style={{ color: q.border.replace("40", "") }}>
                    {q.label}
                  </p>
                  {q.items.map((item) => (
                    <p key={item} className="text-[8px] text-slate-400 leading-tight mb-0.5">· {item}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Recommendation */}
          <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3">
            <span className="mt-0.5 text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold uppercase flex-shrink-0">
              Hoch
            </span>
            <div>
              <p className="text-[9px] font-semibold text-white leading-tight mb-0.5">
                Nischenfokus priorisieren
              </p>
              <p className="text-[8px] text-slate-500 leading-relaxed">
                Statt breiter Zielgruppe zuerst Freelancer im DACH-Raum ansprechen.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating tag */}
      <div className="absolute -top-2 -right-2 rounded-lg border border-white/[0.1] bg-[#0a1628]/90 backdrop-blur-sm px-2.5 py-1.5 shadow-lg">
        <p className="text-[8px] text-slate-400">⚡ Generiert in <span className="text-white font-semibold">43 Sek.</span></p>
      </div>
    </div>
  );
}
