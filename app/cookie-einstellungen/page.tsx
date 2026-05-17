"use client";
import { useState, useEffect } from "react";

export default function CookieEinstellungenPage() {
  const [consent, setConsent] = useState<string | null>(null);

  useEffect(() => {
    setConsent(localStorage.getItem("cookie_consent"));
  }, []);

  function save(value: "accepted" | "declined") {
    localStorage.setItem("cookie_consent", value);
    setConsent(value);
  }

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Cookie-Einstellungen</h1>
        <p className="text-slate-400 text-sm mb-10">
          Verwalte hier deine Cookie-Präferenzen.
        </p>

        <div className="space-y-4">
          {/* Necessary */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">
                  Technisch notwendige Cookies
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Diese Cookies sind für den Betrieb der Website erforderlich (Login-Session,
                  Sicherheit, Consent-Speicherung). Sie können nicht deaktiviert werden.
                </p>
              </div>
              <span className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-medium">
                Immer aktiv
              </span>
            </div>
          </div>

          {/* Analytics */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">
                  Analyse-Cookies
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Optionale Cookies zur Verbesserung unserer Dienste. Derzeit nicht aktiv.
                  Werden nur mit deiner Zustimmung gesetzt.
                </p>
              </div>
              <span className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full bg-white/[0.05] text-slate-500 font-medium">
                Optional
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={() => save("accepted")}
            className={`flex-1 h-10 rounded-xl text-sm font-semibold transition-all ${
              consent === "accepted"
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
                : "border border-white/[0.1] text-slate-400 hover:text-white"
            }`}
          >
            {consent === "accepted" ? "✓ Akzeptiert" : "Alle akzeptieren"}
          </button>
          <button
            onClick={() => save("declined")}
            className={`flex-1 h-10 rounded-xl text-sm font-semibold transition-all ${
              consent === "declined"
                ? "bg-slate-700 text-white"
                : "border border-white/[0.1] text-slate-400 hover:text-white"
            }`}
          >
            {consent === "declined" ? "✓ Abgelehnt" : "Nur notwendige"}
          </button>
        </div>
      </div>
    </div>
  );
}
