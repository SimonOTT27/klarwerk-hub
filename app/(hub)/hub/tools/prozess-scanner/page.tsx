"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProzessResult } from "@/app/api/tools/prozess-scanner/route";

const PRIORITAET_STYLE: Record<string, string> = {
  hoch:    "text-red-400 bg-red-500/10 border-red-500/20",
  mittel:  "text-amber-400 bg-amber-500/10 border-amber-500/20",
  niedrig: "text-slate-400 bg-slate-500/10 border-slate-500/20",
};

const AUFWAND_STYLE: Record<string, string> = {
  gering: "text-emerald-400",
  mittel: "text-amber-400",
  hoch:   "text-red-400",
};

export default function ProzessScannerPage() {
  const [form, setForm] = useState({
    unternehmen: "",
    prozess: "",
    probleme: "",
    mitarbeiter: "",
    tools: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProzessResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/prozess-scanner", {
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
        <span className="text-slate-400 text-sm">Prozess-Scanner</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#3b82f618" }}>
          🔍
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Prozess-Scanner</h1>
          <p className="text-slate-500 text-sm mt-1">
            Engpässe und Ineffizienzen in deinen Abläufen identifizieren und beheben. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Unternehmen / Bereich *</label>
              <input
                required
                value={form.unternehmen}
                onChange={e => setForm(f => ({ ...f, unternehmen: e.target.value }))}
                placeholder="z.B. Mayer Bau GmbH, Abteilung Auftragsabwicklung"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Prozessbeschreibung *</label>
              <textarea
                required
                rows={4}
                value={form.prozess}
                onChange={e => setForm(f => ({ ...f, prozess: e.target.value }))}
                placeholder="Beschreibe den Prozess Schritt für Schritt: Was passiert von Anfang bis Ende? Wer ist beteiligt?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Aktuelle Probleme *</label>
              <textarea
                required
                rows={3}
                value={form.probleme}
                onChange={e => setForm(f => ({ ...f, probleme: e.target.value }))}
                placeholder="Was läuft nicht gut? Wo gibt es Verzögerungen, Fehler oder Frustration?"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Teamgröße <span className="text-slate-600">(optional)</span></label>
                <input
                  value={form.mitarbeiter}
                  onChange={e => setForm(f => ({ ...f, mitarbeiter: e.target.value }))}
                  placeholder="z.B. 3 Mitarbeiter"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">Verwendete Tools <span className="text-slate-600">(optional)</span></label>
                <input
                  value={form.tools}
                  onChange={e => setForm(f => ({ ...f, tools: e.target.value }))}
                  placeholder="z.B. Excel, WhatsApp, E-Mail"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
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
            className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Scanne Prozesse…
              </>
            ) : "Prozess scannen →"}
          </button>
        </form>
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Analyse</p>
            <p className="text-white text-sm leading-relaxed">{result.analyse}</p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Engpässe</p>
            <div className="space-y-4">
              {result.engpaesse.map((e, i) => (
                <div key={i} className="flex gap-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border self-start ${PRIORITAET_STYLE[e.prioritaet]}`}>
                    {e.prioritaet.toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{e.titel}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{e.beschreibung}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Optimierungen</p>
            <div className="space-y-4">
              {result.optimierungen.map((o, i) => (
                <div key={i} className="border-b border-white/[0.04] pb-4 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <p className="text-sm font-medium text-white">{o.massnahme}</p>
                    <span className={`text-xs shrink-0 ${AUFWAND_STYLE[o.aufwand]}`}>
                      Aufwand: {o.aufwand}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">→ {o.nutzen}</p>
                </div>
              ))}
            </div>
          </div>

          {result.tool_empfehlungen.length > 0 && (
            <div className="rounded-2xl border border-blue-500/15 bg-blue-500/5 p-6">
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-3">Tool-Empfehlungen</p>
              <ul className="space-y-2">
                {result.tool_empfehlungen.map((t, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-300">
                    <span className="text-blue-400 shrink-0">🔧</span> {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">Fazit</p>
            <p className="text-white text-sm leading-relaxed">{result.fazit}</p>
          </div>

          <button
            onClick={() => { setResult(null); setForm({ unternehmen: "", prozess: "", probleme: "", mitarbeiter: "", tools: "" }); }}
            className="w-full h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Neuen Prozess analysieren
          </button>
        </div>
      )}
    </div>
  );
}
