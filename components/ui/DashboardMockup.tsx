export default function DashboardMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none">
      {/* Glow behind */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-violet-600/10 rounded-3xl blur-3xl scale-95 pointer-events-none" />

      {/* Browser chrome */}
      <div className="relative rounded-2xl border border-white/[0.1] bg-[#0a1628] shadow-2xl overflow-hidden">
        {/* Titlebar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#060e1c]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <div className="flex-1 mx-3 h-5 rounded-md bg-white/[0.05] flex items-center px-3">
            <span className="text-[9px] text-slate-600">klarwerk-digital.de/hub</span>
          </div>
        </div>

        {/* App topbar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.05] bg-[#07101f]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <span className="text-white font-bold text-[8px]">K</span>
            </div>
            <span className="text-[10px] font-semibold text-white">Klarwerk Hub</span>
          </div>
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">MK</span>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="p-4 space-y-3">
          {/* Welcome + stats */}
          <div className="flex items-center justify-between mb-1">
            <div>
              <p className="text-[11px] font-bold text-white">Hallo, Markus 👋</p>
              <p className="text-[9px] text-slate-500">Dein Klarwerk Hub</p>
            </div>
            <div className="flex gap-2">
              {[{ l: "Paket", v: "Starter", c: "#818cf8" }, { l: "Credits", v: "18", c: "#fff" }].map((s) => (
                <div key={s.l} className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-center">
                  <p className="text-[8px] text-slate-600">{s.l}</p>
                  <p className="text-[10px] font-bold" style={{ color: s.c }}>{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tool grid */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: "📊", name: "Veyra Scout", color: "#10b981", active: true },
              { icon: "🏗️", name: "Velora One", color: "#3b82f6", active: false },
              { icon: "👥", name: "Klarwerk CRM", color: "#8b5cf6", active: false },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-xl border p-2.5 transition-all"
                style={{
                  borderColor: t.active ? `${t.color}30` : "rgba(255,255,255,0.05)",
                  background: t.active ? `${t.color}08` : "rgba(255,255,255,0.02)",
                }}
              >
                <span className="text-base">{t.icon}</span>
                <p className="text-[9px] font-medium text-white mt-1 leading-tight">{t.name}</p>
                {!t.active && (
                  <p className="text-[7px] text-slate-600 mt-0.5">Coming soon</p>
                )}
              </div>
            ))}
          </div>

          {/* Recent analyses */}
          <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-3">
            <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Letzte Analysen</p>
            <div className="space-y-1.5">
              {[
                { name: "SaaS-Tool für Freelancer", score: 74, status: "Fertig" },
                { name: "Lokale Bäckerei — Expansion", score: 58, status: "Fertig" },
              ].map((a) => (
                <div key={a.name} className="flex items-center justify-between">
                  <p className="text-[9px] text-slate-400 truncate max-w-[140px]">{a.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-emerald-400">{a.score}</span>
                    <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500">{a.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upgrade bar */}
          <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-3 py-2 flex items-center justify-between">
            <p className="text-[9px] text-indigo-300">Auf Pro upgraden → 100 Analysen/Monat</p>
            <div className="w-12 h-5 rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center">
              <span className="text-white text-[8px] font-semibold">Upgrade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -top-3 -right-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm px-3 py-2 shadow-lg">
        <p className="text-[9px] font-semibold text-emerald-400">✓ Neue Analyse bereit</p>
        <p className="text-[8px] text-slate-500">Veyra Scout · gerade eben</p>
      </div>

      {/* Floating score card */}
      <div className="absolute -bottom-3 -left-4 rounded-xl border border-white/[0.1] bg-[#0a1628]/90 backdrop-blur-sm px-3 py-2 shadow-lg">
        <p className="text-[8px] text-slate-500 mb-0.5">Marktpotenzial</p>
        <p className="text-xl font-bold text-white">74<span className="text-xs text-slate-500">/100</span></p>
      </div>
    </div>
  );
}
