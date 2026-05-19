"use client";

import { useState } from "react";
import Link from "next/link";
import type { BusinessplanResult } from "@/app/api/tools/businessplan/route";

export default function BusinessplanPage() {
  const [form, setForm] = useState({
    idee: "",
    branche: "",
    zielgruppe: "",
    alleinstellung: "",
    gruender: "",
    finanzierungsbedarf: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BusinessplanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/businessplan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Fehler beim Generieren."); return; }
      setResult(data);
    } catch {
      setError("Verbindungsfehler. Bitte versuche es erneut.");
    } finally {
      setLoading(false);
    }
  }

  function copyAll() {
    if (!result) return;
    const text = [
      "BUSINESSPLAN (ENTWURF)",
      `\n${result.zusammenfassung}`,
      ...result.sektionen.map(s => `\n${s.titel}\n${s.inhalt}`),
      `\nNächste Schritte:\n${result.naechste_schritte.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      `\nHinweis: ${result.hinweis}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/hub" className="text-slate-600 hover:text-slate-400 transition-colors text-sm">
          ← Hub
        </Link>
        <span className="text-slate-700">/</span>
        <span className="text-slate-400 text-sm">Businessplan Light</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#8b5cf618" }}>
          📋
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Businessplan Light</h1>
          <p className="text-slate-500 text-sm mt-1">
            Strukturierter Businessplan-Entwurf in Minuten — von der Idee bis zur Strategie. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Geschäftsidee *</label>
              <textarea
                required
                rows={3}
                value={form.idee}
                onChange={e => setForm(f => ({ ...f, idee: e.target.value }))}
                placeholder="Beschreibe deine Geschäftsidee: Was ist das Produkt/die Leistung, welches Problem löst es?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Branche *</label>
                <input
                  required
                  value={form.branche}
                  onChange={e => setForm(f => ({ ...f, branche: e.target.value }))}
                  placeholder="z.B. SaaS, E-Commerce, Beratung"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Gründer / Team *</label>
                <input
                  required
                  value={form.gruender}
                  onChange={e => setForm(f => ({ ...f, gruender: e.target.value }))}
                  placeholder="z.B. Einzelgründer, 2 Gründer (Tech + Marketing)"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Zielgruppe *</label>
              <input
                required
                value={form.zielgruppe}
                onChange={e => setForm(f => ({ ...f, zielgruppe: e.target.value }))}
                placeholder="z.B. Freelancer im Bereich Design, KMUs in Deutschland"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Alleinstellungsmerkmal (USP) *</label>
              <textarea
                required
                rows={2}
                value={form.alleinstellung}
                onChange={e => setForm(f => ({ ...f, alleinstellung: e.target.value }))}
                placeholder="Was macht dein Angebot einzigartig? Warum sollten Kunden genau dich wählen?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Finanzierungsbedarf <span className="text-slate-600">(optional)</span></label>
              <input
                value={form.finanzierungsbedarf}
                onChange={e => setForm(f => ({ ...f, finanzierungsbedarf: e.target.value }))}
                placeholder="z.B. Eigenfinanziert, 50.000 € Kredit, 100.000 € Investorenkapital"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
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
            className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Erstelle Businessplan…
              </>
            ) : "Businessplan generieren →"}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest">Executive Summary</p>
              <button
                onClick={copyAll}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                📋 Alles kopieren
              </button>
            </div>
            <p className="text-white text-sm leading-relaxed">{result.zusammenfassung}</p>
          </div>

          <div className="space-y-3">
            {result.sektionen.map((s) => (
              <div key={s.titel} className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">{s.titel}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{s.inhalt}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-6">
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3">Nächste Schritte</p>
            <ol className="space-y-2">
              {result.naechste_schritte.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3">
            <p className="text-xs text-amber-400/80 leading-relaxed">⚠️ {result.hinweis}</p>
          </div>

          <button
            onClick={() => { setResult(null); setForm({ idee: "", branche: "", zielgruppe: "", alleinstellung: "", gruender: "", finanzierungsbedarf: "" }); }}
            className="w-full h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Neuen Businessplan erstellen
          </button>
        </div>
      )}
    </div>
  );
}
