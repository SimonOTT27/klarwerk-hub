import { auth } from "@/lib/auth";
import { getToolsByCategory } from "@/data/tools";
import { PLAN_LABEL, PLAN_COLOR, PLAN_CREDITS, planAtLeast } from "@/data/config";
import type { Plan } from "@/data/config";
import type { HubTool } from "@/data/tools";
import Link from "next/link";
import { cn } from "@/lib/utils";

const STATUS_BADGE: Record<string, string> = {
  "beta":         "Beta",
  "coming-soon":  "Bald",
};

function ToolCard({ tool, userPlan, hasCredits }: {
  tool: HubTool;
  userPlan: Plan;
  hasCredits: boolean;
}) {
  const locked = tool.minPlan !== null && !planAtLeast(userPlan, tool.minPlan);
  const noCredits = tool.creditCost > 0 && !hasCredits && !locked;
  const isComingSoon = tool.status === "coming-soon";
  const isBeta = tool.status === "beta";
  const disabled = isComingSoon || locked;

  const card = (
    <div
      className={cn(
        "group relative rounded-2xl border border-white/[0.07] bg-[#0d1627] p-5 transition-all duration-200 h-full flex flex-col",
        disabled
          ? "opacity-40 cursor-default"
          : noCredits
          ? "cursor-pointer hover:border-amber-500/30"
          : "hover:border-white/[0.15] hover:bg-[#111e33] cursor-pointer hover:shadow-lg hover:shadow-black/20"
      )}
    >
      {!disabled && !noCredits && (
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(260px at 0% 0%, ${tool.colorHex}12 0%, transparent 70%)` }}
        />
      )}

      <div className="relative flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0"
            style={{ backgroundColor: `${tool.colorHex}18` }}
          >
            {tool.icon}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {locked && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold uppercase tracking-wider">
                {PLAN_LABEL[tool.minPlan!]}+
              </span>
            )}
            {isBeta && !locked && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold uppercase tracking-wider">
                Beta
              </span>
            )}
            {isComingSoon && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/[0.05] text-slate-600 font-semibold uppercase tracking-wider border border-white/[0.05]">
                Bald
              </span>
            )}
            {!disabled && !locked && (
              <svg
                className="w-3 h-3 text-slate-700 group-hover:text-slate-400 transition-colors mt-0.5"
                fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            )}
          </div>
        </div>

        <h3 className={cn(
          "font-semibold text-sm mb-1.5 transition-colors leading-snug",
          disabled ? "text-slate-500" : "text-white group-hover:text-violet-200"
        )}>
          {tool.name}
        </h3>
        <p className="text-slate-500 text-xs leading-relaxed flex-1">{tool.description}</p>

        {tool.creditCost > 0 && !disabled && (
          <div className="mt-3 flex items-center gap-1">
            <span className="text-[10px] text-slate-700">1 Credit pro Nutzung</span>
          </div>
        )}
      </div>
    </div>
  );

  if (disabled) return <div key={tool.id}>{card}</div>;

  if (locked) {
    return (
      <Link href="/pricing" className="h-full block">
        {card}
      </Link>
    );
  }

  if (tool.isApiRoute) {
    return (
      <a href={tool.href} className="h-full block">
        {card}
      </a>
    );
  }

  return (
    <Link href={tool.href} className="h-full block">
      {card}
    </Link>
  );
}

export default async function HubPage() {
  const session = await auth();
  const user = session!.user as {
    name?: string;
    email?: string;
    plan?: string;
    credits?: number;
  };

  const firstName = user.name?.split(" ")[0] ?? "dort";
  const plan = (user.plan ?? "FREE") as Plan;
  const credits = user.credits ?? 0;
  const planColor = PLAN_COLOR[plan] ?? PLAN_COLOR.FREE;
  const maxCredits = PLAN_CREDITS[plan] ?? 2;
  const hasCredits = credits > 0;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Guten Morgen" : hour < 18 ? "Hallo" : "Guten Abend";

  const categories = getToolsByCategory();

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
            <p className="text-slate-500 text-sm mt-1.5">Alle deine Business-Tools auf einen Blick.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${planColor}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
              {PLAN_LABEL[plan] ?? plan}
            </div>
            <Link href="/hub/account">
              <div className="rounded-xl border border-white/[0.07] bg-[#0d1627] px-4 py-2 text-center min-w-[72px] hover:border-white/[0.14] transition-colors">
                <div className="text-[10px] text-slate-600 mb-0.5 uppercase tracking-wider">Credits</div>
                <div className="text-sm font-bold text-white">{credits}</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Credits bar */}
        {maxCredits > 0 && (
          <div className="mt-4 max-w-xs">
            <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
                style={{ width: `${Math.min(100, (credits / maxCredits) * 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-700 mt-1">{credits} von {maxCredits} Credits übrig</p>
          </div>
        )}

        <div className="mt-6 h-px bg-gradient-to-r from-white/[0.06] via-white/[0.04] to-transparent" />
      </div>

      {/* Tool categories */}
      <div className="space-y-10">
        {categories.map((cat) => (
          <div key={cat.id}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-base">{cat.icon}</span>
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{cat.label}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {cat.tools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  userPlan={plan}
                  hasCredits={hasCredits}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Upgrade banner for free users */}
      {plan === "FREE" && (
        <div className="relative mt-12 rounded-2xl border border-indigo-500/20 bg-[#0d1627] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/60 via-transparent to-violet-950/30 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white mb-1">Du bist im Free-Plan</p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Upgrade auf Starter für 19 €/Monat und erhalte 20 KI-Analysen, alle Business-Tools und Marktanalyse.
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

      {/* No credits banner */}
      {plan !== "FREE" && credits === 0 && (
        <div className="relative mt-12 rounded-2xl border border-amber-500/20 bg-[#0d1627] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-950/40 via-transparent to-orange-950/20 pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white mb-1">Credits aufgebraucht</p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Deine monatlichen Credits sind aufgebraucht. Sie werden automatisch am Monatsbeginn erneuert.
              </p>
            </div>
            <Link
              href="/pricing"
              className="flex-shrink-0 inline-flex items-center gap-2 h-9 px-5 rounded-xl text-sm font-semibold border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-colors"
            >
              Upgrade für mehr Credits →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
