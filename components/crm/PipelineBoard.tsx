"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DealForm from "@/components/crm/DealForm";

const STAGES = [
  { key: "NEW",       label: "Neu",          dot: "bg-slate-500" },
  { key: "CONTACTED", label: "Kontaktiert",  dot: "bg-blue-500" },
  { key: "QUALIFIED", label: "Qualifiziert", dot: "bg-violet-500" },
  { key: "PROPOSAL",  label: "Angebot",      dot: "bg-amber-500" },
  { key: "WON",       label: "Gewonnen",     dot: "bg-emerald-500" },
  { key: "LOST",      label: "Verloren",     dot: "bg-red-500" },
] as const;

type StageKey = typeof STAGES[number]["key"];

interface Deal {
  id: string;
  title: string;
  value: number | null;
  stage: string;
  notes: string | null;
  contactId: string | null;
  contact: { id: string; name: string } | null;
}

interface Contact { id: string; name: string; company: string | null }

export default function PipelineBoard({ deals, contacts }: { deals: Deal[]; contacts: Contact[] }) {
  const router = useRouter();
  const [editDeal, setEditDeal] = useState<Deal | null>(null);
  const [deleteDeal, setDeleteDeal] = useState<Deal | null>(null);
  const [deleting, setDeleting] = useState(false);

  const byStage = Object.fromEntries(
    STAGES.map((s) => [s.key, deals.filter((d) => d.stage === s.key)])
  ) as Record<StageKey, Deal[]>;

  async function handleStageChange(dealId: string, stage: string) {
    await fetch(`/api/crm/deals/${dealId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage }),
    });
    router.refresh();
  }

  async function handleDelete() {
    if (!deleteDeal) return;
    setDeleting(true);
    await fetch(`/api/crm/deals/${deleteDeal.id}`, { method: "DELETE" });
    setDeleting(false);
    setDeleteDeal(null);
    router.refresh();
  }

  return (
    <>
      {/* ── Desktop Kanban ── */}
      <div className="hidden sm:grid sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {STAGES.map((stage) => {
          const stageDeals = byStage[stage.key];
          const stageValue = stageDeals.reduce((sum, d) => sum + (d.value ?? 0), 0);
          return (
            <div key={stage.key} className="flex flex-col gap-2">
              <div className="rounded-xl border border-white/[0.07] bg-[#0d1627] px-3 py-2.5">
                <div className="flex items-center justify-between mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${stage.dot}`} />
                    <span className="text-xs font-semibold text-slate-300">{stage.label}</span>
                  </div>
                  <span className="text-[10px] text-slate-600">{stageDeals.length}</span>
                </div>
                {stageValue > 0 && (
                  <p className="text-[10px] text-emerald-500 ml-3">{stageValue.toLocaleString("de-DE")} €</p>
                )}
              </div>
              {stageDeals.map((d) => (
                <KanbanCard
                  key={d.id}
                  deal={d}
                  stages={STAGES}
                  onEdit={() => setEditDeal(d)}
                  onDelete={() => setDeleteDeal(d)}
                  onStageChange={(stage) => handleStageChange(d.id, stage)}
                />
              ))}
              {stageDeals.length === 0 && (
                <div className="rounded-xl border border-dashed border-white/[0.05] px-3 py-5 text-center">
                  <span className="text-[10px] text-slate-700">Leer</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Mobile List ── */}
      <div className="sm:hidden space-y-4">
        {STAGES.map((stage) => {
          const stageDeals = byStage[stage.key];
          if (stageDeals.length === 0) return null;
          return (
            <div key={stage.key}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full ${stage.dot}`} />
                <span className="text-xs font-semibold text-slate-400">{stage.label}</span>
                <span className="text-[10px] text-slate-600">({stageDeals.length})</span>
              </div>
              <div className="space-y-2">
                {stageDeals.map((d) => (
                  <div key={d.id} className="rounded-xl border border-white/[0.07] bg-[#0d1627] p-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm text-white font-medium truncate">{d.title}</p>
                      {d.contact && (
                        <Link href={`/hub/crm/contacts/${d.contact.id}`} className="text-xs text-slate-500 hover:text-violet-400">
                          {d.contact.name}
                        </Link>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {d.value != null && <span className="text-xs font-semibold text-emerald-400">{d.value.toLocaleString("de-DE")} €</span>}
                      <button onClick={() => setEditDeal(d)} className="text-xs text-slate-500 hover:text-white border border-white/[0.08] px-2 py-1 rounded-lg transition-colors">✎</button>
                      <button onClick={() => setDeleteDeal(d)} className="text-xs text-slate-600 hover:text-red-400 transition-colors">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        {deals.length === 0 && (
          <p className="text-sm text-slate-600 text-center py-8">Noch keine Deals</p>
        )}
      </div>

      {/* ── Edit Modal ── */}
      {editDeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditDeal(null)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-white/[0.1] bg-[#0d1627] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-white">Deal bearbeiten</h2>
              <button onClick={() => setEditDeal(null)} className="text-slate-500 hover:text-white text-xl leading-none">×</button>
            </div>
            <DealForm
              contacts={contacts}
              dealId={editDeal.id}
              initial={{
                title: editDeal.title,
                value: editDeal.value,
                stage: editDeal.stage,
                contactId: editDeal.contactId,
                notes: editDeal.notes,
              }}
              onClose={() => { setEditDeal(null); router.refresh(); }}
            />
          </div>
        </div>
      )}

      {/* ── Delete Confirm ── */}
      {deleteDeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteDeal(null)} />
          <div className="relative w-full max-w-sm rounded-2xl border border-white/[0.1] bg-[#0d1627] p-6 shadow-2xl">
            <h2 className="text-base font-semibold text-white mb-2">Deal löschen?</h2>
            <p className="text-sm text-slate-400 mb-5">„{deleteDeal.title}" wird dauerhaft gelöscht.</p>
            <div className="flex gap-3">
              <button onClick={handleDelete} disabled={deleting}
                className="h-9 px-4 rounded-xl bg-red-500/10 text-red-400 text-sm border border-red-500/20 hover:bg-red-500/20 disabled:opacity-50 transition-all">
                {deleting ? "…" : "Löschen"}
              </button>
              <button onClick={() => setDeleteDeal(null)}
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

function KanbanCard({ deal, stages, onEdit, onDelete, onStageChange }: {
  deal: Deal;
  stages: typeof STAGES;
  onEdit: () => void;
  onDelete: () => void;
  onStageChange: (stage: string) => void;
}) {
  const [stageOpen, setStageOpen] = useState(false);

  return (
    <div className="relative rounded-xl border border-white/[0.07] bg-[#0d1627] p-3 hover:border-violet-500/20 transition-colors group">
      {/* Delete btn */}
      <button
        onClick={onDelete}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 text-xs transition-all leading-none"
      >
        ✕
      </button>

      {/* Title */}
      <p
        onClick={onEdit}
        className="text-xs font-medium text-white leading-snug mb-1.5 pr-4 cursor-pointer hover:text-violet-300 transition-colors"
      >
        {deal.title}
      </p>

      {/* Contact */}
      {deal.contact && (
        <Link
          href={`/hub/crm/contacts/${deal.contact.id}`}
          className="text-[10px] text-slate-500 hover:text-violet-400 transition-colors block mb-2"
        >
          {deal.contact.name}
        </Link>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        {deal.value != null ? (
          <span className="text-[11px] font-semibold text-emerald-400">{deal.value.toLocaleString("de-DE")} €</span>
        ) : <span />}

        {/* Quick stage change */}
        <div className="relative">
          <button
            onClick={() => setStageOpen(!stageOpen)}
            className="text-[10px] text-slate-600 hover:text-slate-300 transition-colors"
            title="Stage ändern"
          >
            ⇄ Stage
          </button>
          {stageOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setStageOpen(false)} />
              <div className="absolute bottom-full right-0 mb-1 w-36 rounded-xl border border-white/[0.1] bg-[#050c18] shadow-2xl z-20 overflow-hidden">
                {stages.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => { setStageOpen(false); onStageChange(s.key); }}
                    className={`w-full text-left flex items-center gap-2 px-3 py-2 text-[11px] hover:bg-white/[0.05] transition-colors ${
                      deal.stage === s.key ? "text-white font-semibold" : "text-slate-400"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${s.dot}`} />
                    {s.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
