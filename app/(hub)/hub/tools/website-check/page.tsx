"use client";

import { useState } from "react";
import Link from "next/link";
import type { WebsiteCheckResult } from "@/app/api/tools/website-check/route";

const NOTE_COLOR: Record<string, string> = {
  A: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  B: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  C: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  D: "text-red-400 bg-red-500/10 border-red-500/20",
};

export default function WebsiteCheckPage() {
  const [form, setForm] = useState({
    url: "",
    branche: "",
    ziel: "",
    zielgruppe: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WebsiteCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/website-check", {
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
        <span className="text-slate-400 text-sm">Website-Check</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#10b98118" }}>
          🌐
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Website-Check</h1>
          <p className="text-slate-500 text-sm mt-1">
            Analyse deiner Website auf Botschaft, SEO, Design und Conversion. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Website-URL *</label>
              <input
                required
                type="url"
                value={form.url}
                onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
                placeholder="https://deine-website.de"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Branche *</label>
              <input
                required
                value={form.branche}
                onChange={e => setForm(f => ({ ...f, branche: e.target.value }))}
                placeholder="z.B. Steuerberatung, Online-Shop, Coaching"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Ziel der Website *</label>
              <input
                required
                value={form.ziel}
                onChange={e => setForm(f => ({ ...f, ziel: e.target.value }))}
                placeholder="z.B. Leads generieren, Produkte verkaufen, Termine buchen"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Zielgruppe *</label>
              <input
                required
                value={form.zielgruppe}
                onChange={e => setForm(f => ({ ...f, zielgruppe: e.target.value }))}
                placeholder="z.B. Selbstständige ab 35 Jahren, KMUs in der DACH-Region"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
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
            className="w-full h-12 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analysiere Website…
              </>
            ) : "Website analysieren →"}
          </button>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Gesamtbewertung</p>
            <p className="text-white text-sm leading-relaxed">{result.gesamtbewertung}</p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Bewertung nach Kategorie</p>
            <div className="space-y-4">
              {result.kategorien.map((k) => (
                <div key={k.name} className="flex gap-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-lg border ${NOTE_COLOR[k.note] ?? NOTE_COLOR.C} shrink-0 self-start mt-0.5`}>
                    {k.note}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{k.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{k.feedback}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-5">
              <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3">Stärken</p>
              <ul className="space-y-2">
                {result.staerken.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-300">
                    <span className="text-emerald-400 shrink-0">✓</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-500/15 bg-red-500/5 p-5">
              <p className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-3">Schwachstellen</p>
              <ul className="space-y-2">
                {result.schwachstellen.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-300">
                    <span className="text-red-400 shrink-0">!</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-500/15 bg-amber-500/5 p-6">
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-3">Sofort-Prioritäten</p>
            <ol className="space-y-2">
              {result.prioritaeten.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Nächste Schritte</p>
            <ul className="space-y-2">
              {result.naechste_schritte.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-indigo-400 shrink-0 mt-0.5">→</span> {s}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => { setResult(null); setForm({ url: "", branche: "", ziel: "", zielgruppe: "" }); }}
            className="w-full h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Neue Analyse
          </button>
        </div>
      )}
    </div>
  );
}
