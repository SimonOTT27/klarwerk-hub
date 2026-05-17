"use client";
import { useState } from "react";
import DealForm from "@/components/crm/DealForm";

interface Contact { id: string; name: string; company?: string | null }

export default function NewDealButton({ contacts, initialContactId }: { contacts: Contact[]; initialContactId?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center h-9 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
      >
        + Deal
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-white/[0.1] bg-[#0d1627] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-white">Neuer Deal</h2>
              <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-white transition-colors text-lg leading-none">×</button>
            </div>
            <DealForm contacts={contacts} initialContactId={initialContactId} onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
