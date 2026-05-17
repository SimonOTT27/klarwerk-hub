import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import KlarwerkLogo from "@/components/ui/KlarwerkLogo";
import LogoutButton from "@/components/hub/LogoutButton";

export default async function HubLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const initials = (session.user.name ?? session.user.email ?? "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const isAdmin = (session.user as { isAdmin?: boolean }).isAdmin;

  return (
    <div className="min-h-screen bg-[#050c18]">
      {/* Hub Topbar */}
      <div className="fixed top-0 left-0 right-0 z-40 h-14 border-b border-white/[0.06] bg-[#050c18]/95 backdrop-blur-xl flex items-center justify-between px-6">
        <Link href="/hub" className="hover:opacity-80 transition-opacity">
          <KlarwerkLogo size={26} variant="hub" />
        </Link>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <Link
              href="/hub/admin"
              className="text-[10px] font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider hover:bg-violet-500/20 transition-colors"
            >
              Admin
            </Link>
          )}
          <span className="text-xs text-slate-600 hidden md:block">{session.user.email}</span>
          <div className="w-px h-4 bg-white/[0.08] hidden sm:block" />
          <LogoutButton />
          <Link href="/hub/account">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-transparent hover:ring-violet-500/30 transition-all">
              {initials}
            </div>
          </Link>
        </div>
      </div>

      <div className="pt-14 px-6 py-10">
        <div className="max-w-5xl mx-auto">{children}</div>
      </div>
    </div>
  );
}
