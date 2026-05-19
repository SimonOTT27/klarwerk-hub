"use client";

import { useState } from "react";
import Link from "next/link";
import type { KundenavtarResult } from "@/app/api/tools/kundenavatar/route";

export default function KundenavtarPage() {
  const [form, setForm] = useState({
    branche: "",
    angebot: "",
    zielgruppe: "",
    problem: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<KundenavtarResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/kundenavatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Fehler beim Erstellen."); return; }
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
        <span className="text-slate-400 text-sm">Kundenavatar</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#f59e0b18" }}>
          🎯
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Kundenavatar-Generator</h1>
          <p className="text-slate-500 text-sm mt-1">
            Detailliertes Kundenprofil mit Zielen, Motiven und Ansprachestrategie. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Branche *</label>
                <input
                  required
                  value={form.branche}
                  onChange={e => setForm(f => ({ ...f, branche: e.target.value }))}
                  placeholder="z.B. Online-Marketing, Coaching, Handwerk"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Angebot / Produkt *</label>
                <input
                  required
                  value={form.angebot}
                  onChange={e => setForm(f => ({ ...f, angebot: e.target.value }))}
                  placeholder="z.B. SEO-Beratung, Online-Kurs, Software"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Beschreibung der Zielgruppe *</label>
              <textarea
                required
                rows={2}
                value={form.zielgruppe}
                onChange={e => setForm(f => ({ ...f, zielgruppe: e.target.value }))}
                placeholder="z.B. Selbstständige Frauen, 30-45 Jahre, die ein Business aufbauen"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Problem das gelöst wird *</label>
              <textarea
                required
                rows={2}
                value={form.problem}
                onChange={e => setForm(f => ({ ...f, problem: e.target.value }))}
                placeholder="Was ist das Hauptproblem deiner Kunden? Was hält sie nachts wach?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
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
            className="w-full h-12 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Erstelle Kundenavatar…
              </>
            ) : "Kundenavatar erstellen →"}
          </button>
        </form>
      ) : (
        <div className="space-y-5">
          {/* Persona card */}
          <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-950/30 to-transparent p-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 flex items-center justify-center text-2xl shrink-0">
                👤
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{result.name}</h2>
                <p className="text-sm text-amber-300/70">{result.beruf}</p>
                <p className="text-xs text-slate-500 mt-1">{result.alter} · {result.familienstand}</p>
              </div>
            </div>
            {result.motto && (
              <div className="mt-4 border-t border-amber-500/10 pt-4">
                <p className="text-sm text-slate-400 italic">„{result.motto}"</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Ziele", items: result.ziele, color: "text-emerald-400", bg: "border-emerald-500/15 bg-emerald-500/5", icon: "🎯" },
              { label: "Herausforderungen", items: result.herausforderungen, color: "text-red-400", bg: "border-red-500/15 bg-red-500/5", icon: "😤" },
              { label: "Kaufmotive", items: result.kaufmotive, color: "text-blue-400", bg: "border-blue-500/15 bg-blue-500/5", icon: "💡" },
              { label: "Einwände", items: result.einwaende, color: "text-amber-400", bg: "border-amber-500/15 bg-amber-500/5", icon: "🤔" },
            ].map(({ label, items, color, bg, icon }) => (
              <div key={label} className={`rounded-2xl border ${bg} p-5`}>
                <p className={`text-xs font-semibold ${color} uppercase tracking-widest mb-3`}>{icon} {label}</p>
                <ul className="space-y-1.5">
                  {items.map((item, i) => (
                    <li key={i} className="text-xs text-slate-300 leading-relaxed">• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">📣 Bevorzugte Kanäle</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {result.kanaele.map((k, i) => (
                <span key={i} className="text-xs px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300">
                  {k}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">💬 Ansprache-Strategie</p>
            <p className="text-white text-sm leading-relaxed">{result.ansprache}</p>
          </div>

          {result.beispiel_botschaft && (
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5">
              <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-2">✨ Beispiel-Botschaft</p>
              <p className="text-white text-sm italic leading-relaxed">„{result.beispiel_botschaft}"</p>
            </div>
          )}

          <button
            onClick={() => { setResult(null); setForm({ branche: "", angebot: "", zielgruppe: "", problem: "" }); }}
            className="w-full h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Neuen Avatar erstellen
          </button>
        </div>
      )}
    </div>
  );
}
