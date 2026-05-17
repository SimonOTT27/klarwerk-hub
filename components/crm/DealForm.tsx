"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Contact { id: string; name: string; company?: string | null }
interface DealFormProps {
  contacts: Contact[];
  initialContactId?: string;
  dealId?: string;
  initial?: { title?: string; value?: number | null; stage?: string; contactId?: string | null; notes?: string | null };
  onClose?: () => void;
}

const STAGES = [
  { value: "NEW",       label: "Neu" },
  { value: "CONTACTED", label: "Kontaktiert" },
  { value: "QUALIFIED", label: "Qualifiziert" },
  { value: "PROPOSAL",  label: "Angebot" },
  { value: "WON",       label: "Gewonnen" },
  { value: "LOST",      label: "Verloren" },
];

const inputCls = "w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all";

export default function DealForm({ contacts, initialContactId, dealId, initial, onClose }: DealFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const fd = new FormData(e.currentTarget);
    const rawValue = fd.get("value") as string;
    const body = {
      title:     fd.get("title"),
      contactId: fd.get("contactId") || null,
      value:     rawValue ? parseFloat(rawValue) : null,
      stage:     fd.get("stage"),
      notes:     fd.get("notes"),
    };

    const url    = dealId ? `/api/crm/deals/${dealId}` : "/api/crm/deals";
    const method = dealId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setLoading(false);
    if (!res.ok) { const d = await res.json(); setError(d.error ?? "Fehler"); return; }

    router.push("/hub/crm/deals");
    router.refresh();
    onClose?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">Titel *</label>
        <input name="title" required defaultValue={initial?.title} className={inputCls} placeholder="z.B. Website-Redesign für Musterfirma" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Wert (€)</label>
          <input name="value" type="number" min="0" step="0.01" defaultValue={initial?.value ?? ""} className={inputCls} placeholder="0" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Phase</label>
          <select name="stage" defaultValue={initial?.stage ?? "NEW"} className={`${inputCls} cursor-pointer`}>
            {STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">Kontakt</label>
        <select name="contactId" defaultValue={initial?.contactId ?? initialContactId ?? ""} className={`${inputCls} cursor-pointer`}>
          <option value="">— Kein Kontakt —</option>
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>{c.name}{c.company ? ` · ${c.company}` : ""}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">Notizen</label>
        <textarea name="notes" defaultValue={initial?.notes ?? ""} rows={3}
          className={`${inputCls} h-auto py-2.5 resize-none`} placeholder="Details zum Deal…" />
      </div>

      {error && <p className="text-xs text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2">{error}</p>}

      <div className="flex gap-3 pt-1">
        <button type="submit" disabled={loading}
          className="h-10 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity">
          {loading ? "Speichern…" : dealId ? "Speichern" : "Deal erstellen"}
        </button>
        <button type="button" onClick={() => { onClose ? onClose() : router.back(); }}
          className="h-10 px-5 rounded-xl border border-white/[0.1] text-slate-400 text-sm hover:text-white transition-colors">
          Abbrechen
        </button>
      </div>
    </form>
  );
}
