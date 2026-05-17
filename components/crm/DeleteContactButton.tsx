"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteContactButton({ contactId }: { contactId: string }) {
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    await fetch(`/api/crm/contacts/${contactId}`, { method: "DELETE" });
    router.push("/hub/crm/contacts");
    router.refresh();
  }

  if (confirm) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500">Wirklich löschen?</span>
        <button onClick={handleDelete} disabled={loading}
          className="h-8 px-3 rounded-lg bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20 hover:bg-red-500/20 disabled:opacity-50 transition-all">
          {loading ? "…" : "Ja, löschen"}
        </button>
        <button onClick={() => setConfirm(false)}
          className="h-8 px-3 rounded-lg border border-white/[0.08] text-slate-500 text-xs hover:text-white transition-colors">
          Abbrechen
        </button>
      </div>
    );
  }

  return (
    <button onClick={() => setConfirm(true)}
      className="h-8 px-3 rounded-lg border border-white/[0.08] text-slate-500 text-xs hover:text-red-400 hover:border-red-500/20 transition-all">
      Löschen
    </button>
  );
}
