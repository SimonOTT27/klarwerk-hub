import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import ContactForm from "@/components/crm/ContactForm";
import ActivityFeed from "@/components/crm/ActivityFeed";
import { DealStageBadge, ContactStatusBadge } from "@/components/crm/StatusBadge";
import DeleteContactButton from "@/components/crm/DeleteContactButton";

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const userId = session!.user!.id!;
  const { id } = await params;

  const contact = await prisma.contact.findFirst({
    where: { id, userId },
    include: {
      deals: { orderBy: { updatedAt: "desc" } },
      activities: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!contact) notFound();

  const activitiesForFeed = contact.activities.map((a) => ({
    ...a,
    createdAt: a.createdAt.toISOString(),
  }));

  return (
    <div className="max-w-5xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-xs text-slate-500">
        <Link href="/hub/crm" className="hover:text-slate-300 transition-colors">CRM</Link>
        <span>/</span>
        <Link href="/hub/crm/contacts" className="hover:text-slate-300 transition-colors">Kontakte</Link>
        <span>/</span>
        <span className="text-slate-300">{contact.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center text-lg font-bold text-violet-400">
            {contact.name[0].toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-white">{contact.name}</h1>
              <ContactStatusBadge status={contact.status} />
            </div>
            {contact.company && (
              <p className="text-sm text-slate-400">
                {contact.position ? `${contact.position} · ` : ""}{contact.company}
              </p>
            )}
          </div>
        </div>
        <DeleteContactButton contactId={contact.id} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: info + edit form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick info */}
          {(contact.email || contact.phone) && (
            <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Kontaktdaten</h2>
              <div className="space-y-2">
                {contact.email && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-600 w-16">E-Mail</span>
                    <a href={`mailto:${contact.email}`} className="text-sm text-violet-400 hover:underline">{contact.email}</a>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-600 w-16">Telefon</span>
                    <a href={`tel:${contact.phone}`} className="text-sm text-white hover:text-violet-300">{contact.phone}</a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Activity feed */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
            <h2 className="text-sm font-semibold text-white mb-4">Aktivitäten</h2>
            <ActivityFeed activities={activitiesForFeed} contactId={contact.id} />
          </div>
        </div>

        {/* Right: deals + edit */}
        <div className="space-y-6">
          {/* Deals */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-white">Deals</h2>
              <Link href={`/hub/crm/deals?contactId=${contact.id}`}
                className="text-xs text-violet-400 hover:underline">+ Deal</Link>
            </div>
            {contact.deals.length === 0 ? (
              <p className="text-xs text-slate-600 py-3 text-center">Noch keine Deals</p>
            ) : (
              <div className="space-y-2">
                {contact.deals.map((d) => (
                  <div key={d.id} className="p-2.5 rounded-xl border border-white/[0.05] bg-white/[0.02]">
                    <p className="text-xs font-medium text-white mb-1">{d.title}</p>
                    <div className="flex items-center justify-between">
                      {d.value != null && (
                        <span className="text-xs text-emerald-400 font-semibold">{d.value.toLocaleString("de-DE")} €</span>
                      )}
                      <DealStageBadge stage={d.stage} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Edit form */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
            <h2 className="text-sm font-semibold text-white mb-4">Bearbeiten</h2>
            <ContactForm
              contactId={contact.id}
              initial={{
                name: contact.name,
                email: contact.email ?? undefined,
                phone: contact.phone ?? undefined,
                company: contact.company ?? undefined,
                position: contact.position ?? undefined,
                status: contact.status,
                notes: contact.notes ?? undefined,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
