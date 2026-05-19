"use client";

import { useState } from "react";
import Link from "next/link";
import type { PreisfinderResult } from "@/app/api/tools/preisfinder/route";

export default function PreisfinderPage() {
  const [form, setForm] = useState({
    produkt: "",
    branche: "",
    zielgruppe: "",
    kosten: "",
    wettbewerber: "",
    positionierung: "mittel" as "guenstig" | "mittel" | "premium",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PreisfinderResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/preisfinder", {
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

  const POS_OPTIONS = [
    { value: "guenstig", label: "Günstig", desc: "Preisführerschaft, maximaler Absatz" },
    { value: "mittel", label: "Mittelfeld", desc: "Preis-Leistung, breiter Markt" },
    { value: "premium", label: "Premium", desc: "Qualität, exklusive Positionierung" },
  ] as const;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/hub" className="text-slate-600 hover:text-slate-400 transition-colors text-sm">
          ← Hub
        </Link>
        <span className="text-slate-700">/</span>
        <span className="text-slate-400 text-sm">Preisfinder</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#10b98118" }}>
          💰
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Preisfinder</h1>
          <p className="text-slate-500 text-sm mt-1">
            Finde den optimalen Preis mit Marktvergleich und Preisstrategie. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Produkt / Leistung *</label>
              <textarea
                required
                rows={2}
                value={form.produkt}
                onChange={e => setForm(f => ({ ...f, produkt: e.target.value }))}
                placeholder="Was verkaufst du? z.B. 1:1 Business Coaching (90 Min.), Logo-Design-Paket"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Branche *</label>
                <input
                  required
                  value={form.branche}
                  onChange={e => setForm(f => ({ ...f, branche: e.target.value }))}
                  placeholder="z.B. Business Coaching, Webdesign"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Zielgruppe *</label>
                <input
                  required
                  value={form.zielgruppe}
                  onChange={e => setForm(f => ({ ...f, zielgruppe: e.target.value }))}
                  placeholder="z.B. Selbstständige, KMUs"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-3">Gewünschte Positionierung *</label>
              <div className="grid grid-cols-3 gap-2">
                {POS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, positionierung: opt.value }))}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      form.positionierung === opt.value
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/[0.14]"
                    }`}
                  >
                    <p className="text-xs font-semibold mb-0.5">{opt.label}</p>
                    <p className="text-[10px] opacity-70 leading-snug">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Deine Kosten <span className="text-slate-600">(optional)</span></label>
                <input
                  value={form.kosten}
                  onChange={e => setForm(f => ({ ...f, kosten: e.target.value }))}
                  placeholder="z.B. 2h Zeitaufwand, Materialkosten 50€"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Wettbewerber-Preise <span className="text-slate-600">(optional)</span></label>
                <input
                  value={form.wettbewerber}
                  onChange={e => setForm(f => ({ ...f, wettbewerber: e.target.value }))}
                  placeholder="z.B. Konkurrenz: 100-300€/Std."
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>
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
            className="w-full h-12 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analysiere Preise…
              </>
            ) : "Optimalen Preis finden →"}
          </button>
        </form>
      ) : (
        <div className="space-y-5">
          {/* Price recommendation */}
          <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/40 to-transparent p-6">
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3">Empfohlener Preis</p>
            <div className="flex items-end gap-4 flex-wrap">
              <div>
                <p className="text-4xl font-bold text-white">{result.empfohlener_preis}</p>
                <p className="text-sm text-emerald-300/60 mt-1">Korridor: {result.preisspanne}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mt-4">{result.begruendung}</p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">{result.strategie_name}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{result.strategie_beschreibung}</p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Marktvergleich</p>
            <p className="text-sm text-slate-300 leading-relaxed">{result.marktvergleich}</p>
          </div>

          <div className="rounded-2xl border border-blue-500/15 bg-blue-500/5 p-6">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-3">💡 Preispsychologie-Tipps</p>
            <ul className="space-y-2">
              {result.hinweise.map((h, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-blue-400 shrink-0 mt-0.5">→</span> {h}
                </li>
              ))}
            </ul>
          </div>

          {result.upsell_idee && (
            <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 px-4 py-4">
              <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-1">🚀 Upsell-Idee</p>
              <p className="text-sm text-slate-300 leading-relaxed">{result.upsell_idee}</p>
            </div>
          )}

          <button
            onClick={() => { setResult(null); setForm({ produkt: "", branche: "", zielgruppe: "", kosten: "", wettbewerber: "", positionierung: "mittel" }); }}
            className="w-full h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Neuen Preis analysieren
          </button>
        </div>
      )}
    </div>
  );
}
