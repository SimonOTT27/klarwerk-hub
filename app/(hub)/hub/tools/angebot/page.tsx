"use client";

import { useState } from "react";
import Link from "next/link";
import type { AngebotResult } from "@/app/api/tools/angebot/route";

export default function AngebotPage() {
  const [form, setForm] = useState({
    unternehmen: "",
    leistung: "",
    zielkunde: "",
    preis: "",
    besonderheit: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AngebotResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/tools/angebot", {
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
      `Betreff: ${result.betreff}`,
      `\n${result.anrede}`,
      `\n${result.einleitung}`,
      `\nLeistungsumfang:\n${result.leistungen.map(l => `• ${l}`).join("\n")}`,
      `\n${result.mehrwert}`,
      `\n${result.preis_abschnitt}`,
      `\n${result.abschluss}`,
      result.ps ? `\nP.S. ${result.ps}` : "",
    ].filter(Boolean).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/hub" className="text-slate-600 hover:text-slate-400 transition-colors text-sm">
          ← Hub
        </Link>
        <span className="text-slate-700">/</span>
        <span className="text-slate-400 text-sm">Angebotsgenerator</span>
      </div>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#06b6d418" }}>
          📝
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Angebotsgenerator</h1>
          <p className="text-slate-500 text-sm mt-1">
            Professionelles Angebot in Sekunden — direkt zum Versenden. <span className="text-slate-600">· 1 Credit</span>
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Dein Name / Unternehmen *</label>
              <input
                required
                value={form.unternehmen}
                onChange={e => setForm(f => ({ ...f, unternehmen: e.target.value }))}
                placeholder="z.B. Max Mayer, Mayer Design Studio"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Leistung / Produkt *</label>
              <textarea
                required
                rows={3}
                value={form.leistung}
                onChange={e => setForm(f => ({ ...f, leistung: e.target.value }))}
                placeholder="Was bietest du an? Z.B. Website-Erstellung für Handwerker inkl. SEO und Pflege"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Für wen ist das Angebot? *</label>
              <input
                required
                value={form.zielkunde}
                onChange={e => setForm(f => ({ ...f, zielkunde: e.target.value }))}
                placeholder="z.B. Herr Müller, Elektro Müller GmbH"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Preis *</label>
              <input
                required
                value={form.preis}
                onChange={e => setForm(f => ({ ...f, preis: e.target.value }))}
                placeholder="z.B. 2.500 € einmalig oder 299 €/Monat"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Besonderheit / USP <span className="text-slate-600">(optional)</span></label>
              <input
                value={form.besonderheit}
                onChange={e => setForm(f => ({ ...f, besonderheit: e.target.value }))}
                placeholder="z.B. 10 Jahre Erfahrung, 24h-Support, 100% Geld-zurück-Garantie"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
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
            className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generiere Angebot…
              </>
            ) : "Angebot generieren →"}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          {/* Email preview */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1">Betreff</p>
                <p className="text-sm font-semibold text-white">{result.betreff}</p>
              </div>
              <button
                onClick={copyAll}
                className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 border border-white/[0.08] px-3 py-1.5 rounded-lg hover:border-white/[0.15]"
              >
                {copied ? "✓ Kopiert!" : "📋 Alles kopieren"}
              </button>
            </div>

            <div className="px-6 py-5 space-y-5">
              <p className="text-sm text-slate-300">{result.anrede}</p>

              <p className="text-sm text-slate-300 leading-relaxed">{result.einleitung}</p>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Leistungsumfang</p>
                <ul className="space-y-2">
                  {result.leistungen.map((l, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-300">
                      <span className="text-cyan-400 shrink-0">✓</span> {l}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{result.mehrwert}</p>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                <p className="text-sm text-slate-300 leading-relaxed">{result.preis_abschnitt}</p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{result.abschluss}</p>

              {result.ps && (
                <p className="text-xs text-slate-500 italic border-t border-white/[0.05] pt-4">
                  P.S. {result.ps}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => { setResult(null); setForm({ unternehmen: "", leistung: "", zielkunde: "", preis: "", besonderheit: "" }); }}
            className="w-full h-10 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Neues Angebot generieren
          </button>
        </div>
      )}
    </div>
  );
}
