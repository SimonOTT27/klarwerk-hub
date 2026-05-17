import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

const STATUS_LABEL: Record<string, string> = {
  NEW: "Neu", CONTACTED: "Kontaktiert", IN_PROGRESS: "In Bearbeitung", DONE: "Erledigt", ARCHIVED: "Archiviert",
};
const STATUS_COLOR: Record<string, string> = {
  NEW:         "bg-violet-500/10 text-violet-400 border-violet-500/20",
  CONTACTED:   "bg-blue-500/10 text-blue-400 border-blue-500/20",
  IN_PROGRESS: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  DONE:        "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  ARCHIVED:    "bg-slate-500/10 text-slate-500 border-slate-500/20",
};

export default async function AdminDashboardPage() {
  const session = await auth();
  const adminName = session!.user!.name?.split(" ")[0] ?? "Admin";

  const [
    totalUsers, newInquiries, totalInquiries,
    totalContacts, totalDeals, recentInquiries,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.inquiry.count(),
    prisma.contact.count(),
    prisma.deal.count(),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const stats = [
    {
      label: "Nutzer",
      value: totalUsers,
      href: "/hub/admin/nutzer",
      icon: "👤",
      color: "text-indigo-400",
      sub: "registriert",
    },
    {
      label: "Neue Anfragen",
      value: newInquiries,
      href: "/hub/admin/anfragen",
      icon: "📬",
      color: "text-violet-400",
      highlight: newInquiries > 0,
      sub: "unbearbeitet",
    },
    {
      label: "Anfragen",
      value: totalInquiries,
      href: "/hub/admin/anfragen",
      icon: "📋",
      color: "text-slate-300",
      sub: "gesamt",
    },
    {
      label: "Kontakte",
      value: totalContacts,
      href: "/hub/crm/contacts",
      icon: "👥",
      color: "text-slate-300",
      sub: "im CRM",
    },
    {
      label: "Deals",
      value: totalDeals,
      href: "/hub/crm/deals",
      icon: "🤝",
      color: "text-slate-300",
      sub: "in Pipeline",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">Hallo, {adminName}</h1>
        <p className="text-slate-500 text-sm mt-0.5">Hier ist eine Übersicht aller Aktivitäten.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`group rounded-2xl border bg-[#0d1627] p-4 hover:border-white/[0.14] transition-all ${
              s.highlight ? "border-violet-500/30 shadow-sm shadow-violet-500/10" : "border-white/[0.07]"
            }`}
          >
            <div className="text-lg mb-2">{s.icon}</div>
            <div className={`text-2xl font-bold mb-0.5 ${s.color}`}>{s.value}</div>
            <div className="text-[10px] text-slate-600 uppercase tracking-wider">{s.label}</div>
            <div className="text-[10px] text-slate-600 mt-0.5">{s.sub}</div>
            {s.highlight && s.value > 0 && (
              <div className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-violet-400 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                Neu
              </div>
            )}
          </Link>
        ))}
      </div>

      {/* Recent inquiries */}
      <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05]">
          <div>
            <h2 className="text-sm font-semibold text-white">Letzte Anfragen</h2>
            <p className="text-[10px] text-slate-600 mt-0.5">Die neuesten Projektanfragen von der Website</p>
          </div>
          <Link href="/hub/admin/anfragen" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
            Alle anzeigen →
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-3xl mb-3">📬</div>
            <p className="text-xs text-slate-600">Noch keine Anfragen eingegangen</p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {recentInquiries.map((inq) => (
              <Link
                key={inq.id}
                href="/hub/admin/anfragen"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-xs font-bold text-violet-400 shrink-0">
                    {inq.name[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-white font-medium truncate">{inq.name}</p>
                    <p className="text-xs text-slate-600">{inq.projectType} · {inq.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className="text-[10px] text-slate-700 hidden sm:block">
                    {new Date(inq.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "short" })}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_COLOR[inq.status]}`}>
                    {STATUS_LABEL[inq.status]}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
