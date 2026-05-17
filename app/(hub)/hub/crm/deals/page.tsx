import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PipelineBoard from "@/components/crm/PipelineBoard";
import NewDealButton from "@/components/crm/NewDealButton";

export default async function DealsPage({ searchParams }: { searchParams: Promise<{ contactId?: string }> }) {
  const session = await auth();
  const userId = session!.user!.id!;
  const { contactId } = await searchParams;

  const [deals, contacts] = await Promise.all([
    prisma.deal.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      include: { contact: { select: { id: true, name: true } } },
    }),
    prisma.contact.findMany({
      where: { userId },
      orderBy: { name: "asc" },
      select: { id: true, name: true, company: true },
    }),
  ]);

  const wonValue = deals
    .filter((d) => d.stage === "WON")
    .reduce((sum, d) => sum + (d.value ?? 0), 0);

  const dealsForBoard = deals.map((d) => ({
    id: d.id,
    title: d.title,
    value: d.value,
    stage: d.stage,
    notes: d.notes,
    contactId: d.contactId,
    contact: d.contact,
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Deal-Pipeline</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {deals.length} Deal{deals.length !== 1 ? "s" : ""} · {wonValue.toLocaleString("de-DE")} € gewonnen
          </p>
        </div>
        <NewDealButton contacts={contacts} initialContactId={contactId} />
      </div>

      <PipelineBoard deals={dealsForBoard} contacts={contacts} />
    </div>
  );
}
