"use client";
import { useState } from "react";
import CustomSelect from "@/components/ui/CustomSelect";

const inputCls = "w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all";
const labelCls = "block text-xs font-medium text-slate-400 mb-1.5";

const PROJECT_TYPES = [
  "CRM-System",
  "ERP / ERP-Modul",
  "Kundenportal",
  "Interne App / Tool",
  "Website mit Backend",
  "Automatisierung",
  "Sonstiges",
];

const BUDGETS = [
  "< 3.000 €",
  "3.000 – 10.000 €",
  "10.000 – 30.000 €",
  "30.000 – 100.000 €",
  "> 100.000 €",
  "Noch offen",
];

const TIMELINES = [
  "So schnell wie möglich",
  "Innerhalb von 1 Monat",
  "1 – 3 Monate",
  "3 – 6 Monate",
  "Mehr als 6 Monate",
  "Noch offen",
];

export default function InquiryForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const fd = new FormData(e.currentTarget);
    const body = {
      name:        fd.get("name"),
      email:       fd.get("email"),
      phone:       fd.get("phone"),
      company:     fd.get("company"),
      projectType: fd.get("projectType"),
      features:    fd.get("features"),
      design:      fd.get("design"),
      budget:      fd.get("budget"),
      timeline:    fd.get("timeline"),
      message:     fd.get("message"),
    };

    const res = await fetch("/api/anfrage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setLoading(false);
    if (!res.ok) {
      const d = await res.json();
      setError(d.error ?? "Fehler beim Senden.");
      return;
    }
    setSuccess(true);
  }

  if (success) {
    return (
      <div className="py-12 text-center">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-2xl mx-auto mb-5">✓</div>
        <h2 className="text-xl font-bold text-white mb-2">Anfrage eingegangen!</h2>
        <p className="text-slate-400 text-sm">
          Danke, wir haben deine Anfrage erhalten und melden uns innerhalb von 24 Stunden bei dir.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Kontakt */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Deine Kontaktdaten</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Name *</label>
            <input name="name" required className={inputCls} placeholder="Max Mustermann" />
          </div>
          <div>
            <label className={labelCls}>E-Mail *</label>
            <input name="email" type="email" required className={inputCls} placeholder="max@firma.de" />
          </div>
          <div>
            <label className={labelCls}>Telefon</label>
            <input name="phone" className={inputCls} placeholder="+49 123 456789" />
          </div>
          <div>
            <label className={labelCls}>Unternehmen</label>
            <input name="company" className={inputCls} placeholder="Musterfirma GmbH" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06]" />

      {/* Projekt */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Dein Projekt</p>

        <div className="mb-4">
          <label className={labelCls}>Projektart *</label>
          <CustomSelect name="projectType" options={PROJECT_TYPES} placeholder="Bitte wählen…" required />
        </div>

        <div className="mb-4">
          <label className={labelCls}>Was soll das System können? *</label>
          <textarea
            name="features"
            required
            rows={5}
            className={`${inputCls} h-auto py-2.5 resize-none`}
            placeholder="Beschreibe die wichtigsten Funktionen, Abläufe und Anforderungen — je genauer, desto besser. z.B. &bdquo;Wir brauchen ein CRM das automatisch E-Mails protokolliert, Angebote als PDF generiert und mit unserem Buchhaltungsprogramm verbunden ist.&ldquo;"
          />
        </div>

        <div>
          <label className={labelCls}>Design & Look</label>
          <textarea
            name="design"
            rows={3}
            className={`${inputCls} h-auto py-2.5 resize-none`}
            placeholder="Wie soll es aussehen? Gibt es Referenzseiten oder Vorbilder? Welche Farben, welcher Stil? (Optional)"
          />
        </div>
      </div>

      <div className="border-t border-white/[0.06]" />

      {/* Rahmen */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Rahmenbedingungen</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Budgetrahmen</label>
            <CustomSelect name="budget" options={BUDGETS} placeholder="Keine Angabe" />
          </div>
          <div>
            <label className={labelCls}>Zeitrahmen</label>
            <CustomSelect name="timeline" options={TIMELINES} placeholder="Keine Angabe" />
          </div>
        </div>
      </div>

      <div>
        <label className={labelCls}>Weitere Informationen</label>
        <textarea
          name="message"
          rows={3}
          className={`${inputCls} h-auto py-2.5 resize-none`}
          placeholder="Gibt es sonst noch etwas, das wir wissen sollten?"
        />
      </div>

      {error && (
        <p className="text-xs text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full h-11 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? "Wird gesendet…" : "Anfrage absenden →"}
      </button>

      <p className="text-center text-[11px] text-slate-600">
        Unverbindlich und kostenlos · Wir melden uns innerhalb von 24 Stunden
      </p>
    </form>
  );
}
