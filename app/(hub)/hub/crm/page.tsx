import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ContactStatusBadge, DealStageBadge } from "@/components/crm/StatusBadge";

export default async function CrmDashboardPage() {
  const session = await auth();
  const userId = session!.user!.id!;

  const [contacts, deals, recentActivities] = await Promise.all([
    prisma.contact.findMany({ where: { userId }, orderBy: { updatedAt: "desc" }, take: 5 }),
    prisma.deal.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: { contact: { select: { name: true } } },
    }),
    prisma.activity.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { contact: { select: { name: true } } },
    }),
  ]);

  const totalContacts = await prisma.contact.count({ where: { userId } });
  const totalDeals    = await prisma.deal.count({ where: { userId } });
  const wonDeals      = await prisma.deal.count({ where: { userId, stage: "WON" } });
  const totalValue    = await prisma.deal.aggregate({ where: { userId, stage: "WON" }, _sum: { value: true } });
  const openDeals     = await prisma.deal.count({ where: { userId, stage: { notIn: ["WON", "LOST"] } } });

  const stats = [
    {
      label: "Kontakte",
      value: totalContacts.toString(),
      icon: "👥",
      sub: "gesamt",
      href: "/hub/crm/contacts",
      color: "from-violet-500/10",
    },
    {
      label: "Deals",
      value: totalDeals.toString(),
      icon: "🤝",
      sub: `${openDeals} offen`,
      href: "/hub/crm/deals",
      color: "from-blue-500/10",
    },
    {
      label: "Gewonnen",
      value: wonDeals.toString(),
      icon: "🏆",
      sub: "abgeschlossen",
      href: "/hub/crm/deals",
      color: "from-emerald-500/10",
    },
    {
      label: "Umsatz",
      value: `${(totalValue._sum.value ?? 0).toLocaleString("de-DE")} €`,
      icon: "💶",
      sub: "aus Won Deals",
      href: "/hub/crm/deals",
      color: "from-amber-500/10",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">CRM-Übersicht</h1>
          <p className="text-slate-500 text-sm mt-0.5">Leads, Kontakte und Deals verwalten</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/hub/crm/contacts/new"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-violet-500/20"
          >
            + Kontakt
          </Link>
          <Link
            href="/hub/crm/deals"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
          >
            Pipeline →
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`relative rounded-2xl border border-white/[0.07] bg-[#0d1627] p-4 hover:border-white/[0.14] transition-all group overflow-hidden`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${s.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
            <div className="relative">
              <div className="text-xl mb-2">{s.icon}</div>
              <div className="text-2xl font-bold text-white mb-0.5">{s.value}</div>
              <div className="text-[10px] text-slate-600 uppercase tracking-wider">{s.label}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{s.sub}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent contacts */}
        <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Letzte Kontakte</h2>
            <Link href="/hub/crm/contacts" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
              Alle ansehen →
            </Link>
          </div>
          {contacts.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-3xl mb-3">👥</div>
              <p className="text-xs text-slate-600 mb-3">Noch keine Kontakte angelegt</p>
              <Link
                href="/hub/crm/contacts/new"
                className="inline-flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors font-medium"
              >
                Ersten Kontakt anlegen →
              </Link>
            </div>
          ) : (
            <div className="space-y-1">
              {contacts.map((c) => (
                <Link
                  key={c.id}
                  href={`/hub/crm/contacts/${c.id}`}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-xs font-bold text-violet-400 shrink-0">
                      {c.name[0].toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-white font-medium group-hover:text-violet-300 transition-colors truncate">
                        {c.name}
                      </p>
                      {c.company && <p className="text-xs text-slate-600 truncate">{c.company}</p>}
                    </div>
                  </div>
                  <ContactStatusBadge status={c.status} />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent deals */}
        <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Aktuelle Deals</h2>
            <Link href="/hub/crm/deals" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
              Pipeline →
            </Link>
          </div>
          {deals.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-3xl mb-3">🤝</div>
              <p className="text-xs text-slate-600 mb-3">Noch keine Deals angelegt</p>
              <Link
                href="/hub/crm/deals"
                className="inline-flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors font-medium"
              >
                Deal anlegen →
              </Link>
            </div>
          ) : (
            <div className="space-y-1">
              {deals.map((d) => (
                <div key={d.id} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                  <div className="min-w-0">
                    <p className="text-sm text-white font-medium truncate">{d.title}</p>
                    {d.contact && <p className="text-xs text-slate-600">{d.contact.name}</p>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {d.value != null && (
                      <span className="text-xs font-semibold text-emerald-400">
                        {d.value.toLocaleString("de-DE")} €
                      </span>
                    )}
                    <DealStageBadge stage={d.stage} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent activities */}
      {recentActivities.length > 0 && (
        <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5 mt-6">
          <h2 className="text-sm font-semibold text-white mb-4">Letzte Aktivitäten</h2>
          <div className="space-y-0 divide-y divide-white/[0.03]">
            {recentActivities.map((a) => (
              <div key={a.id} className="flex gap-3 py-2.5 first:pt-0 last:pb-0">
                <div className="w-7 h-7 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-sm shrink-0 mt-0.5">
                  {a.type === "NOTE" ? "📝" : a.type === "EMAIL" ? "✉️" : a.type === "CALL" ? "📞" : "🤝"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-300 truncate">{a.content}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">
                    {a.contact?.name && (
                      <span className="text-violet-500">{a.contact.name} · </span>
                    )}
                    {new Date(a.createdAt).toLocaleDateString("de-DE", {
                      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
