"use client";

import { useState } from "react";
import Link from "next/link";
import type { BusinessCheckResult } from "@/app/api/tools/business-check/route";

const PRIORITY_COLORS = {
  hoch: "text-red-400 bg-red-500/10 border-red-500/20",
  mittel: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  niedrig: "text-slate-400 bg-slate-500/10 border-slate-500/20",
};

export default function BusinessCheckPage() {
  const [form, setForm] = useState({
    unternehmen: "",
    branche: "",
    angebot: "",
    zielgruppe: "",
    herausforderung: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BusinessCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/business-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Fehler beim Analysieren."); return; }
      setResult(data);
    } catch {
      setError("Verbindungsfehler. Bitte versuche es erneut.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/hub" className="text-slate-600 hover:text-slate-400 transition-colors text-sm">
          ← Hub
        </Link>
        <span className="text-slate-700">/</span>
        <span className="text-slate-400 text-sm">Business Check-up</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#6366f118" }}>
          🏥
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Business Check-up</h1>
          <p className="text-slate-500 text-sm mt-1">
            Analysiere dein Unternehmen auf Stärken, Schwächen, Chancen und Handlungsempfehlungen. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Unternehmensname *</label>
              <input
                required
                value={form.unternehmen}
                onChange={e => setForm(f => ({ ...f, unternehmen: e.target.value }))}
                placeholder="z.B. Mayer Consulting GmbH"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Branche *</label>
              <input
                required
                value={form.branche}
                onChange={e => setForm(f => ({ ...f, branche: e.target.value }))}
                placeholder="z.B. IT-Dienstleistungen, Gastronomie, E-Commerce"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Angebot / Produkt *</label>
              <textarea
                required
                rows={3}
                value={form.angebot}
                onChange={e => setForm(f => ({ ...f, angebot: e.target.value }))}
                placeholder="Was bietest du an? Was unterscheidet dich?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Zielgruppe *</label>
              <input
                required
                value={form.zielgruppe}
                onChange={e => setForm(f => ({ ...f, zielgruppe: e.target.value }))}
                placeholder="z.B. Mittelständische Handwerksbetriebe in Deutschland"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Größte aktuelle Herausforderung *</label>
              <textarea
                required
                rows={3}
                value={form.herausforderung}
                onChange={e => setForm(f => ({ ...f, herausforderung: e.target.value }))}
                placeholder="Was ist dein größtes Problem oder deine größte Herausforderung im Moment?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analysiere…
              </>
            ) : "Business Check-up starten →"}
          </button>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Gesamtbewertung</p>
            <p className="text-white text-sm leading-relaxed">{result.gesamtbewertung}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Stärken", items: result.staerken, color: "text-emerald-400", bg: "border-emerald-500/15 bg-emerald-500/5", dot: "bg-emerald-400" },
              { label: "Schwächen", items: result.schwaechen, color: "text-red-400", bg: "border-red-500/15 bg-red-500/5", dot: "bg-red-400" },
              { label: "Chancen", items: result.chancen, color: "text-blue-400", bg: "border-blue-500/15 bg-blue-500/5", dot: "bg-blue-400" },
              { label: "Risiken", items: result.risiken, color: "text-amber-400", bg: "border-amber-500/15 bg-amber-500/5", dot: "bg-amber-400" },
            ].map(({ label, items, color, bg, dot }) => (
              <div key={label} className={`rounded-2xl border ${bg} p-5`}>
                <p className={`text-xs font-semibold ${color} uppercase tracking-widest mb-3`}>{label}</p>
                <ul className="space-y-2">
                  {items.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-300">
                      <span className={`w-1.5 h-1.5 rounded-full ${dot} mt-1.5 shrink-0`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Empfehlungen</p>
            <ol className="space-y-3">
              {result.empfehlungen.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/15 text-indigo-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">Fazit</p>
            <p className="text-white text-sm leading-relaxed">{result.fazit}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setResult(null); setForm({ unternehmen: "", branche: "", angebot: "", zielgruppe: "", herausforderung: "" }); }}
              className="flex-1 h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
            >
              Neue Analyse
            </button>
            <button
              onClick={() => {
                const text = [
                  `Business Check-up: ${form.unternehmen}`,
                  `\nGesamtbewertung:\n${result.gesamtbewertung}`,
                  `\nStärken:\n${result.staerken.map(s => `• ${s}`).join("\n")}`,
                  `\nSchwächen:\n${result.schwaechen.map(s => `• ${s}`).join("\n")}`,
                  `\nChancen:\n${result.chancen.map(s => `• ${s}`).join("\n")}`,
                  `\nRisiken:\n${result.risiken.map(s => `• ${s}`).join("\n")}`,
                  `\nEmpfehlungen:\n${result.empfehlungen.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
                  `\nFazit:\n${result.fazit}`,
                ].join("\n");
                navigator.clipboard.writeText(text);
              }}
              className="flex-1 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] text-slate-300 text-sm hover:text-white transition-colors"
            >
              📋 Kopieren
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
