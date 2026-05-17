import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import ContactList from "@/components/crm/ContactList";

const STATUSES = [
  { value: "", label: "Alle" },
  { value: "LEAD", label: "Lead" },
  { value: "PROSPECT", label: "Prospect" },
  { value: "CUSTOMER", label: "Kunde" },
  { value: "INACTIVE", label: "Inaktiv" },
];

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const session = await auth();
  const userId = session!.user!.id!;
  const { q, status } = await searchParams;

  const contacts = await prisma.contact.findMany({
    where: {
      userId,
      ...(status ? { status: status as "LEAD" | "PROSPECT" | "CUSTOMER" | "INACTIVE" } : {}),
      ...(q ? { OR: [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { company: { contains: q, mode: "insensitive" } },
      ]} : {}),
    },
    orderBy: { updatedAt: "desc" },
    include: { _count: { select: { deals: true, activities: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Kontakte</h1>
          <p className="text-slate-500 text-sm mt-0.5">{contacts.length} Kontakt{contacts.length !== 1 ? "e" : ""}</p>
        </div>
        <Link href="/hub/crm/contacts/new"
          className="inline-flex items-center h-9 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity">
          + Kontakt
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <form className="flex-1 min-w-[200px]">
          {status && <input type="hidden" name="status" value={status} />}
          <input
            name="q"
            defaultValue={q}
            placeholder="Name, E-Mail oder Unternehmen…"
            className="w-full h-9 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-all"
          />
        </form>
        <div className="flex gap-1.5 flex-wrap">
          {STATUSES.map((s) => (
            <Link
              key={s.value}
              href={`/hub/crm/contacts?${new URLSearchParams({ ...(q ? { q } : {}), ...(s.value ? { status: s.value } : {}) })}`}
              className={`h-9 px-3 rounded-xl text-xs font-medium transition-all ${
                (status ?? "") === s.value
                  ? "bg-violet-600 text-white"
                  : "border border-white/[0.08] text-slate-500 hover:text-white"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {contacts.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-12 text-center">
          <p className="text-slate-500 mb-3">{q || status ? "Keine Kontakte gefunden" : "Noch keine Kontakte"}</p>
          {!q && !status && (
            <Link href="/hub/crm/contacts/new" className="text-sm text-violet-400 hover:underline">
              Ersten Kontakt anlegen →
            </Link>
          )}
        </div>
      ) : (
        <ContactList contacts={contacts} />
      )}
    </div>
  );
}
