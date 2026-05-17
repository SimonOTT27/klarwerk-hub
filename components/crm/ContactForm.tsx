"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ContactFormProps {
  initial?: {
    name?: string; email?: string; phone?: string;
    company?: string; position?: string; status?: string; notes?: string;
  };
  contactId?: string;
}

const STATUSES = [
  { value: "LEAD",     label: "Lead" },
  { value: "PROSPECT", label: "Prospect" },
  { value: "CUSTOMER", label: "Kunde" },
  { value: "INACTIVE", label: "Inaktiv" },
];

const inputCls = "w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all";
const labelCls = "block text-xs font-medium text-slate-400 mb-1.5";

export default function ContactForm({ initial, contactId }: ContactFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const fd = new FormData(e.currentTarget);
    const body = {
      name:     fd.get("name"),
      email:    fd.get("email"),
      phone:    fd.get("phone"),
      company:  fd.get("company"),
      position: fd.get("position"),
      status:   fd.get("status"),
      notes:    fd.get("notes"),
    };

    const url     = contactId ? `/api/crm/contacts/${contactId}` : "/api/crm/contacts";
    const method  = contactId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setLoading(false);
    if (!res.ok) {
      const d = await res.json();
      setError(d.error ?? "Fehler beim Speichern");
      return;
    }

    const saved = await res.json();
    router.push(`/hub/crm/contacts/${saved.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Name *</label>
          <input name="name" required defaultValue={initial?.name} className={inputCls} placeholder="Max Mustermann" />
        </div>
        <div>
          <label className={labelCls}>Status</label>
          <select name="status" defaultValue={initial?.status ?? "LEAD"}
            className={`${inputCls} cursor-pointer`}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>E-Mail</label>
          <input name="email" type="email" defaultValue={initial?.email ?? ""} className={inputCls} placeholder="max@firma.de" />
        </div>
        <div>
          <label className={labelCls}>Telefon</label>
          <input name="phone" defaultValue={initial?.phone ?? ""} className={inputCls} placeholder="+49 123 456789" />
        </div>
        <div>
          <label className={labelCls}>Unternehmen</label>
          <input name="company" defaultValue={initial?.company ?? ""} className={inputCls} placeholder="Musterfirma GmbH" />
        </div>
        <div>
          <label className={labelCls}>Position</label>
          <input name="position" defaultValue={initial?.position ?? ""} className={inputCls} placeholder="Geschäftsführer" />
        </div>
      </div>
      <div>
        <label className={labelCls}>Notizen</label>
        <textarea name="notes" defaultValue={initial?.notes ?? ""} rows={4}
          className={`${inputCls} h-auto py-2.5 resize-none`}
          placeholder="Interne Notizen zu diesem Kontakt…" />
      </div>

      {error && (
        <p className="text-xs text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2">{error}</p>
      )}

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="h-10 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
          {loading ? "Speichern…" : contactId ? "Änderungen speichern" : "Kontakt erstellen"}
        </button>
        <button type="button" onClick={() => router.back()}
          className="h-10 px-5 rounded-xl border border-white/[0.1] text-slate-400 text-sm hover:text-white transition-colors">
          Abbrechen
        </button>
      </div>
    </form>
  );
}
