"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ContactStatusBadge } from "@/components/crm/StatusBadge";

interface Contact {
  id: string;
  name: string;
  email: string | null;
  company: string | null;
  status: string;
  _count: { deals: number; activities: number };
}

export default function ContactList({ contacts }: { contacts: Contact[] }) {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const deleteTarget = contacts.find((c) => c.id === deleteId);

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    await fetch(`/api/crm/contacts/${deleteId}`, { method: "DELETE" });
    setDeleting(false);
    setDeleteId(null);
    router.refresh();
  }

  if (contacts.length === 0) return null;

  return (
    <>
      <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] overflow-hidden">
        <div className="divide-y divide-white/[0.04]">
          {contacts.map((c) => (
            <div key={c.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition-colors group">
              <Link href={`/hub/crm/contacts/${c.id}`} className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center text-sm font-bold text-violet-400 shrink-0">
                  {c.name[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors truncate">{c.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {c.company && <span className="text-xs text-slate-500 truncate">{c.company}</span>}
                    {c.email && <span className="text-xs text-slate-600 truncate hidden sm:block">{c.email}</span>}
                  </div>
                </div>
              </Link>
              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden sm:flex items-center gap-3 text-xs text-slate-600">
                  {c._count.deals > 0 && <span>{c._count.deals} Deal{c._count.deals !== 1 ? "s" : ""}</span>}
                  {c._count.activities > 0 && <span>{c._count.activities} Akt.</span>}
                </div>
                <ContactStatusBadge status={c.status} />
                <button
                  onClick={() => setDeleteId(c.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all text-xs ml-1"
                  title="Löschen"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative w-full max-w-sm rounded-2xl border border-white/[0.1] bg-[#0d1627] p-6 shadow-2xl">
            <h2 className="text-base font-semibold text-white mb-2">Kontakt löschen?</h2>
            <p className="text-sm text-slate-400 mb-5">
              „{deleteTarget.name}" und alle zugehörigen Aktivitäten werden dauerhaft gelöscht.
            </p>
            <div className="flex gap-3">
              <button onClick={handleDelete} disabled={deleting}
                className="h-9 px-4 rounded-xl bg-red-500/10 text-red-400 text-sm border border-red-500/20 hover:bg-red-500/20 disabled:opacity-50 transition-all">
                {deleting ? "…" : "Löschen"}
              </button>
              <button onClick={() => setDeleteId(null)}
                className="h-9 px-4 rounded-xl border border-white/[0.1] text-slate-400 text-sm hover:text-white transition-colors">
                Abbrechen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
