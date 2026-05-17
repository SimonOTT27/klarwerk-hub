import { prisma } from "@/lib/prisma";
import InquiryList from "@/components/admin/InquiryList";

export default async function AdminAnfragenPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const newCount = inquiries.filter((i) => i.status === "NEW").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Projektanfragen</h1>
          <p className="text-slate-500 text-sm mt-0.5">{inquiries.length} gesamt</p>
        </div>
        {newCount > 0 && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 text-xs font-semibold text-violet-400">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            {newCount} neue {newCount === 1 ? "Anfrage" : "Anfragen"}
          </div>
        )}
      </div>
      <InquiryList inquiries={inquiries.map((i) => ({ ...i, createdAt: i.createdAt.toISOString() }))} />
    </div>
  );
}
