import { auth } from "@/lib/auth";
import { PRODUCTS } from "@/data/products";
import Link from "next/link";
import { cn } from "@/lib/utils";

const PLAN_LABEL: Record<string, string> = {
  FREE: "Free",
  STARTER: "Starter",
  PRO: "Pro",
  BUSINESS: "Business",
};

const PLAN_COLOR: Record<string, string> = {
  FREE:     "text-slate-400 bg-slate-500/10 border-slate-500/20",
  STARTER:  "text-blue-400 bg-blue-500/10 border-blue-500/20",
  PRO:      "text-violet-400 bg-violet-500/10 border-violet-500/20",
  BUSINESS: "text-amber-400 bg-amber-500/10 border-amber-500/20",
};

const HUB_TILES = [
  ...PRODUCTS.filter((p) => p.id !== "weitere").map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    icon: p.icon,
    colorHex: p.colorHex,
    status: p.status,
    href: p.ssoPath ?? p.hubHref ?? p.href,
    external: false,
  })),
  {
    id: "billing",
    name: "Abrechnung",
    description: "Paket verwalten, Upgrades und Rechnungshistorie.",
    icon: "💳",
    colorHex: "#6366f1",
    status: "live" as const,
    href: "/hub/account",
    external: false,
  },
];

export default async function HubPage() {
  const session = await auth();
  const user = session!.user as { name?: string; email?: string; plan?: string; credits?: number };
  const firstName = user.name?.split(" ")[0] ?? "dort";
  const plan = user.plan ?? "FREE";
  const credits = user.credits ?? 2;
  const planColor = PLAN_COLOR[plan] ?? PLAN_COLOR.FREE;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Guten Morgen" : hour < 18 ? "Hallo" : "Guten Abend";

  return (
    <div>
      {/* Welcome header */}
      <div className="mb-10">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs text-slate-600 mb-1 font-medium uppercase tracking-widest">Klarwerk Hub</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {greeting}, {firstName} 👋
            </h1>
            <p className="text-slate-500 text-sm mt-1.5">Alle deine Tools auf einen Blick.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${planColor}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
              {PLAN_LABEL[plan] ?? plan}
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#0d1627] px-4 py-2 text-center min-w-[64px]">
              <div className="text-[10px] text-slate-600 mb-0.5 uppercase tracking-wider">Credits</div>
              <div className="text-sm font-bold text-white">{credits}</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-6 h-px bg-gradient-to-r from-white/[0.06] via-white/[0.04] to-transparent" />
      </div>

      {/* Tool grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {HUB_TILES.map((tile) => {
          const isComingSoon = tile.status === "coming-soon";

          const Card = (
            <div
              className={cn(
                "group relative rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 transition-all duration-200 h-full",
                isComingSoon
                  ? "opacity-50 cursor-default"
                  : "hover:border-white/[0.15] hover:bg-[#111e33] cursor-pointer hover:shadow-lg hover:shadow-black/20"
              )}
            >
              {/* Hover glow */}
              {!isComingSoon && (
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(280px at 0% 0%, ${tile.colorHex}10 0%, transparent 70%)` }}
                />
              )}

              <div className="relative flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: `${tile.colorHex}18` }}
                  >
                    {tile.icon}
                  </div>
                  {isComingSoon ? (
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/[0.05] text-slate-600 font-semibold uppercase tracking-wider border border-white/[0.05]">
                      Bald
                    </span>
                  ) : (
                    <svg
                      className="w-3.5 h-3.5 text-slate-700 group-hover:text-slate-400 transition-colors mt-1"
                      fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  )}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1.5 group-hover:text-violet-200 transition-colors">
                  {tile.name}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed flex-1">{tile.description}</p>
              </div>
            </div>
          );

          if (isComingSoon) return <div key={tile.id}>{Card}</div>;

          // API routes need a full page load, not client-side navigation
          if (tile.href.startsWith("/api/")) {
            return (
              <a key={tile.id} href={tile.href} className="h-full">
                {Card}
              </a>
            );
          }

          return (
            <Link key={tile.id} href={tile.href} target={tile.external ? "_blank" : undefined} className="h-full">
              {Card}
            </Link>
          );
        })}
      </div>

      {/* Upgrade banner for free users */}
      {plan === "FREE" && (
        <div className="relative rounded-2xl border border-indigo-500/20 bg-[#0d1627] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/60 via-transparent to-violet-950/30 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white mb-1">Du bist im Free-Plan</p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Upgrade auf Starter und erhalte 20 Analysen/Monat, PDF-Export und volle CRM-Nutzung ab 9 €/Monat.
              </p>
            </div>
            <Link
              href="/pricing"
              className="flex-shrink-0 inline-flex items-center gap-2 h-9 px-5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20"
            >
              Jetzt upgraden
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
