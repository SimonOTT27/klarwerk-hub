"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const PLAN_COLOR: Record<string, string> = {
  FREE:     "bg-slate-500/10 text-slate-400 border-slate-500/20",
  STARTER:  "bg-blue-500/10 text-blue-400 border-blue-500/20",
  PRO:      "bg-violet-500/10 text-violet-400 border-violet-500/20",
  BUSINESS: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

const PLANS = ["FREE", "STARTER", "PRO", "BUSINESS"];

interface User {
  id: string; name: string | null; email: string; plan: string;
  isAdmin: boolean; credits: number; createdAt: string;
  _count: { contacts: number; deals: number };
}

async function patchUser(id: string, data: object) {
  await fetch(`/api/admin/nutzer/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export default function AdminUserList({ users, currentUserId }: { users: User[]; currentUserId: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState<string | null>(null);
  const [editCredits, setEditCredits] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(null);

  async function toggleAdmin(user: User) {
    if (user.id === currentUserId) return;
    setSaving(user.id);
    await patchUser(user.id, { isAdmin: !user.isAdmin });
    setSaving(null);
    router.refresh();
  }

  async function changePlan(userId: string, plan: string) {
    setSaving(userId);
    await patchUser(userId, { plan });
    setSaving(null);
    router.refresh();
  }

  async function saveCredits(user: User) {
    const val = parseInt(editCredits[user.id] ?? String(user.credits), 10);
    if (isNaN(val) || val < 0) return;
    setSaving(user.id);
    await patchUser(user.id, { credits: val });
    setSaving(null);
    setEditCredits((prev) => { const n = { ...prev }; delete n[user.id]; return n; });
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] overflow-hidden">
      <div className="divide-y divide-white/[0.04]">
        {users.map((u) => {
          const isOpen = expanded === u.id;
          const creditsVal = editCredits[u.id] ?? String(u.credits);
          const creditsDirty = editCredits[u.id] !== undefined && editCredits[u.id] !== String(u.credits);

          return (
            <div key={u.id}>
              {/* Summary row */}
              <button
                onClick={() => setExpanded(isOpen ? null : u.id)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors text-left"
              >
                {/* Avatar */}
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-sm font-bold text-indigo-400 shrink-0">
                  {(u.name ?? u.email)[0].toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-medium text-white truncate">{u.name ?? "—"}</p>
                    {u.isAdmin && (
                      <span className="text-[9px] font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                        Admin
                      </span>
                    )}
                    {u.id === currentUserId && (
                      <span className="text-[9px] text-slate-600">(du)</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">{u.email}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${PLAN_COLOR[u.plan]}`}>
                    {u.plan}
                  </span>
                  <span className="text-xs text-slate-600 hidden sm:block">{u.credits} Cr.</span>
                  <svg
                    className={`w-3.5 h-3.5 text-slate-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Expanded detail */}
              {isOpen && (
                <div className="border-t border-white/[0.04] px-5 py-5 bg-white/[0.01] space-y-5">
                  {/* Meta */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {[
                      { label: "Kontakte", value: u._count.contacts },
                      { label: "Deals", value: u._count.deals },
                      { label: "Mitglied seit", value: new Date(u.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "short", year: "numeric" }) },
                    ].map((f) => (
                      <div key={f.label}>
                        <p className="text-[10px] text-slate-600 mb-0.5">{f.label}</p>
                        <p className="text-slate-300">{f.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Plan selector */}
                  <div>
                    <p className="text-[10px] text-slate-600 mb-2">Plan ändern</p>
                    <div className="flex gap-1.5 flex-wrap">
                      {PLANS.map((p) => (
                        <button
                          key={p}
                          onClick={() => changePlan(u.id, p)}
                          disabled={saving === u.id || u.plan === p}
                          className={`text-[10px] font-semibold px-3 py-1.5 rounded-lg border transition-all disabled:opacity-40 ${
                            u.plan === p ? PLAN_COLOR[p] : "border-white/[0.06] text-slate-600 hover:text-slate-400 hover:border-white/[0.1]"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Credits editor */}
                  <div>
                    <p className="text-[10px] text-slate-600 mb-2">Credits</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditCredits((p) => ({ ...p, [u.id]: String(Math.max(0, parseInt(creditsVal, 10) - 1)) }))}
                        className="w-7 h-7 rounded-lg border border-white/[0.08] text-slate-400 hover:text-white text-sm flex items-center justify-center transition-colors"
                      >−</button>
                      <input
                        type="number"
                        min={0}
                        value={creditsVal}
                        onChange={(e) => setEditCredits((p) => ({ ...p, [u.id]: e.target.value }))}
                        className="w-16 h-7 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2 text-xs text-white text-center focus:outline-none focus:border-violet-500/40"
                      />
                      <button
                        onClick={() => setEditCredits((p) => ({ ...p, [u.id]: String(parseInt(creditsVal, 10) + 1) }))}
                        className="w-7 h-7 rounded-lg border border-white/[0.08] text-slate-400 hover:text-white text-sm flex items-center justify-center transition-colors"
                      >+</button>
                      {creditsDirty && (
                        <button
                          onClick={() => saveCredits(u)}
                          disabled={saving === u.id}
                          className="h-7 px-3 rounded-lg bg-violet-600 text-white text-[11px] font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
                        >
                          {saving === u.id ? "…" : "Speichern"}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Admin toggle */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
                    <div>
                      <p className="text-xs text-slate-300 font-medium">Admin-Rechte</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">
                        {u.isAdmin ? "Hat vollen Admin-Zugriff" : "Normaler Nutzer"}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleAdmin(u)}
                      disabled={saving === u.id || u.id === currentUserId}
                      className={`text-[10px] font-semibold px-3 py-1.5 rounded-lg border transition-all disabled:opacity-40 ${
                        u.isAdmin
                          ? "bg-violet-500/10 text-violet-400 border-violet-500/20 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20"
                          : "border-white/[0.08] text-slate-500 hover:text-white hover:border-white/[0.14]"
                      }`}
                    >
                      {u.isAdmin ? "Admin entziehen" : "Admin machen"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
