import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLATFORM_PRICING, PLAN_CREDITS } from "@/data/config";
import Link from "next/link";

const PLAN_LABEL: Record<string, string> = {
  FREE: "Free", STARTER: "Starter", PRO: "Pro", BUSINESS: "Business",
};

const PLAN_COLOR: Record<string, string> = {
  FREE:     "from-slate-500/15 to-slate-500/5 border-slate-500/20 text-slate-300",
  STARTER:  "from-blue-500/15 to-blue-500/5 border-blue-500/20 text-blue-300",
  PRO:      "from-violet-500/20 to-violet-500/5 border-violet-500/25 text-violet-300",
  BUSINESS: "from-amber-500/15 to-amber-500/5 border-amber-500/20 text-amber-300",
};

export default async function AccountPage() {
  const session = await auth();
  const user = await prisma.user.findUnique({
    where: { id: session!.user!.id! },
  });

  if (!user) return null;

  const planKey = user.plan as keyof typeof PLAN_COLOR;
  const currentPlan = PLATFORM_PRICING.find((t) => t.id === user.plan);
  const planColorClass = PLAN_COLOR[planKey] ?? PLAN_COLOR.FREE;
  const maxCredits = PLAN_CREDITS[user.plan as keyof typeof PLAN_CREDITS] ?? 2;

  const initials = (user.name ?? user.email ?? "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Account & Abrechnung</h1>
        <p className="text-slate-500 text-sm mt-1">Verwalte dein Profil und dein Klarwerk-Paket.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-5">

          {/* Profile card */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                {initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{user.name ?? "Unbekannt"}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            </div>

            <dl className="space-y-3 border-t border-white/[0.05] pt-4">
              {[
                { label: "Name", value: user.name ?? "—" },
                { label: "E-Mail", value: user.email },
                {
                  label: "Mitglied seit",
                  value: new Date(user.createdAt).toLocaleDateString("de-DE", {
                    day: "2-digit", month: "long", year: "numeric",
                  }),
                },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-1">
                  <dt className="text-xs text-slate-600">{row.label}</dt>
                  <dd className="text-xs text-slate-300 font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Plan card */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
            <h2 className="text-sm font-semibold text-white mb-5">Aktuelles Paket</h2>

            <div className={`rounded-xl border bg-gradient-to-br ${planColorClass} p-4 mb-5`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-current opacity-70 mb-0.5 uppercase tracking-wider font-medium">
                    {PLAN_LABEL[user.plan] ?? user.plan}
                  </p>
                  <p className="text-2xl font-bold text-white">
                    {currentPlan?.price === 0 ? "Kostenlos" : `${currentPlan?.price ?? "—"} €`}
                    {currentPlan && currentPlan.price > 0 && (
                      <span className="text-sm font-normal text-current opacity-60 ml-1">/Monat</span>
                    )}
                  </p>
                </div>
                {currentPlan && (
                  <div className="text-right">
                    <p className="text-xs text-current opacity-70">{currentPlan.credits} Analysen</p>
                    <p className="text-[10px] text-current opacity-50 mt-0.5">pro Monat</p>
                  </div>
                )}
              </div>
            </div>

            {/* Credits bar */}
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] px-4 py-3 mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">Credits diesen Monat</span>
                <span className="text-xs font-bold text-white">{user.credits}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
                  style={{
                    width: `${Math.min(100, (user.credits / maxCredits) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {user.plan === "FREE" && (
              <Link
                href="/pricing"
                className="flex items-center justify-center gap-2 w-full h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20"
              >
                Paket upgraden
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">

          {/* Actions */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Navigation</h2>
            <div className="space-y-1.5">
              <Link
                href="/hub"
                className="flex items-center gap-2.5 w-full h-9 px-3 rounded-xl border border-white/[0.07] text-slate-400 text-xs hover:text-white hover:border-white/[0.14] hover:bg-white/[0.02] transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Zurück zum Hub
              </Link>
              <Link
                href="/pricing"
                className="flex items-center gap-2.5 w-full h-9 px-3 rounded-xl border border-white/[0.07] text-slate-400 text-xs hover:text-white hover:border-white/[0.14] hover:bg-white/[0.02] transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
                Preise ansehen
              </Link>
            </div>
          </div>

          {/* Danger zone */}
          <div className="rounded-2xl border border-red-500/10 bg-[#0d1627] p-5">
            <h2 className="text-xs font-semibold text-red-400/70 uppercase tracking-widest mb-4">Konto</h2>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button
                type="submit"
                className="flex items-center gap-2.5 w-full h-9 px-3 rounded-xl border border-red-500/15 text-red-400 text-xs hover:bg-red-500/5 hover:border-red-500/25 transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                </svg>
                Abmelden
              </button>
            </form>
          </div>

          {/* Legal */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Rechtliches</h2>
            <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
              Deine Daten werden sicher gespeichert und nicht an Dritte weitergegeben.
            </p>
            <Link href="/datenschutz" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              Datenschutzerklärung →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
