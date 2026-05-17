"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie_consent", "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("cookie_consent", "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50">
      <div className="rounded-2xl border border-white/[0.08] bg-[#0d1627]/95 backdrop-blur-xl shadow-2xl p-5">
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          Wir verwenden technisch notwendige Cookies für Login und Session. Für
          optionale Analyse-Cookies bitten wir um deine Zustimmung.{" "}
          <Link href="/datenschutz" className="text-indigo-400 hover:underline">
            Datenschutz
          </Link>
        </p>
        <div className="flex gap-2">
          <button
            onClick={accept}
            className="flex-1 h-9 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Akzeptieren
          </button>
          <button
            onClick={decline}
            className="flex-1 h-9 rounded-lg border border-white/[0.1] text-slate-400 text-sm hover:text-white hover:border-white/20 transition-colors"
          >
            Ablehnen
          </button>
        </div>
      </div>
    </div>
  );
}
