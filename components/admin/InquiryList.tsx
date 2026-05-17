"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const STATUSES = [
  { key: "NEW",         label: "Neu",             cls: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
  { key: "CONTACTED",   label: "Kontaktiert",      cls: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  { key: "IN_PROGRESS", label: "In Bearbeitung",   cls: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  { key: "DONE",        label: "Erledigt",         cls: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  { key: "ARCHIVED",    label: "Archiviert",       cls: "bg-slate-500/10 text-slate-500 border-slate-500/20" },
];

interface Inquiry {
  id: string; name: string; email: string; phone: string | null;
  company: string | null; projectType: string; features: string;
  design: string | null; budget: string | null; timeline: string | null;
  message: string | null; status: string; internalNote: string | null;
  createdAt: string;
}

export default function InquiryList({ inquiries }: { inquiries: Inquiry[] }) {
  const router = useRouter();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);

  async function updateStatus(id: string, status: string) {
    setSaving(id);
    await fetch(`/api/admin/anfragen/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setSaving(null);
    router.refresh();
  }

  async function saveNote(id: string, inq: Inquiry) {
    setSaving(id);
    await fetch(`/api/admin/anfragen/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ internalNote: notes[id] ?? inq.internalNote ?? "" }),
    });
    setSaving(null);
    router.refresh();
  }

  if (inquiries.length === 0) {
    return (
      <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-12 text-center">
        <p className="text-slate-500">Noch keine Anfragen eingegangen</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {inquiries.map((inq) => {
        const status = STATUSES.find((s) => s.key === inq.status) ?? STATUSES[0];
        const isOpen = expanded === inq.id;

        return (
          <div key={inq.id} className="rounded-2xl border border-white/[0.07] bg-[#0d1627] overflow-hidden">
            {/* Header row */}
            <button
              onClick={() => setExpanded(isOpen ? null : inq.id)}
              className="w-full flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors text-left"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-semibold text-white">{inq.name}</p>
                  {inq.company && <span className="text-xs text-slate-500">· {inq.company}</span>}
                </div>
                <p className="text-xs text-slate-500">{inq.projectType} · {inq.email}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-slate-600 hidden sm:block">
                  {new Date(inq.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "short", year: "numeric" })}
                </span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${status.cls}`}>
                  {status.label}
                </span>
                <svg className={`w-4 h-4 text-slate-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* Expanded detail */}
            {isOpen && (
              <div className="border-t border-white/[0.06] px-5 py-5 space-y-5">
                {/* Contact info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "E-Mail", value: inq.email, href: `mailto:${inq.email}` },
                    { label: "Telefon", value: inq.phone },
                    { label: "Unternehmen", value: inq.company },
                    { label: "Budget", value: inq.budget },
                    { label: "Zeitrahmen", value: inq.timeline },
                    { label: "Projektart", value: inq.projectType },
                  ].map((f) => f.value ? (
                    <div key={f.label}>
                      <p className="text-[10px] text-slate-600 mb-0.5">{f.label}</p>
                      {f.href
                        ? <a href={f.href} className="text-xs text-violet-400 hover:underline">{f.value}</a>
                        : <p className="text-xs text-slate-300">{f.value}</p>}
                    </div>
                  ) : null)}
                </div>

                {/* Features */}
                <div>
                  <p className="text-[10px] text-slate-600 mb-1">Was soll das System können?</p>
                  <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap bg-white/[0.02] rounded-xl p-3 border border-white/[0.05]">{inq.features}</p>
                </div>

                {inq.design && (
                  <div>
                    <p className="text-[10px] text-slate-600 mb-1">Design & Look</p>
                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap bg-white/[0.02] rounded-xl p-3 border border-white/[0.05]">{inq.design}</p>
                  </div>
                )}

                {inq.message && (
                  <div>
                    <p className="text-[10px] text-slate-600 mb-1">Weitere Infos</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{inq.message}</p>
                  </div>
                )}

                {/* Status change */}
                <div>
                  <p className="text-[10px] text-slate-600 mb-2">Status ändern</p>
                  <div className="flex flex-wrap gap-2">
                    {STATUSES.map((s) => (
                      <button
                        key={s.key}
                        onClick={() => updateStatus(inq.id, s.key)}
                        disabled={saving === inq.id}
                        className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg border transition-all disabled:opacity-50 ${
                          inq.status === s.key
                            ? s.cls + " ring-1 ring-white/20"
                            : "border-white/[0.08] text-slate-500 hover:text-white"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Internal note */}
                <div>
                  <p className="text-[10px] text-slate-600 mb-1.5">Interne Notiz</p>
                  <textarea
                    rows={3}
                    defaultValue={inq.internalNote ?? ""}
                    onChange={(e) => setNotes((n) => ({ ...n, [inq.id]: e.target.value }))}
                    placeholder="Nur für das Team sichtbar…"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/40 resize-none mb-2"
                  />
                  <button
                    onClick={() => saveNote(inq.id, inq)}
                    disabled={saving === inq.id}
                    className="h-8 px-4 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
                  >
                    {saving === inq.id ? "Speichern…" : "Notiz speichern"}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
