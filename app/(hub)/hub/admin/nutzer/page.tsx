import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import AdminUserList from "@/components/admin/AdminUserList";

export default async function AdminNutzerPage() {
  const session = await auth();
  const currentUserId = session!.user!.id!;

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true, name: true, email: true, plan: true,
      isAdmin: true, createdAt: true, credits: true,
      _count: { select: { contacts: true, deals: true } },
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">Nutzerverwaltung</h1>
          <p className="text-slate-500 text-sm mt-0.5">{users.length} {users.length === 1 ? "Nutzer" : "Nutzer"} registriert</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.07] bg-[#0d1627] text-xs text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Alle Änderungen sofort aktiv
        </div>
      </div>
      <AdminUserList
        users={users.map((u) => ({ ...u, createdAt: u.createdAt.toISOString() }))}
        currentUserId={currentUserId}
      />
    </div>
  );
}
