import { cn } from "@/lib/utils";

const STATUS_CONFIG = {
  LEAD:      { label: "Lead",      classes: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  PROSPECT:  { label: "Prospect",  classes: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  CUSTOMER:  { label: "Kunde",     classes: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  INACTIVE:  { label: "Inaktiv",   classes: "bg-slate-500/10 text-slate-500 border-slate-500/20" },
};

const STAGE_CONFIG = {
  NEW:       { label: "Neu",           classes: "bg-slate-500/10 text-slate-400 border-slate-500/20" },
  CONTACTED: { label: "Kontaktiert",   classes: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  QUALIFIED: { label: "Qualifiziert",  classes: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
  PROPOSAL:  { label: "Angebot",       classes: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  WON:       { label: "Gewonnen",      classes: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  LOST:      { label: "Verloren",      classes: "bg-red-500/10 text-red-400 border-red-500/20" },
};

const ACTIVITY_CONFIG = {
  NOTE:    { label: "Notiz",    icon: "📝" },
  EMAIL:   { label: "E-Mail",   icon: "✉️" },
  CALL:    { label: "Anruf",    icon: "📞" },
  MEETING: { label: "Meeting",  icon: "🤝" },
};

export function ContactStatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.LEAD;
  return (
    <span className={cn("inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full border", cfg.classes)}>
      {cfg.label}
    </span>
  );
}

export function DealStageBadge({ stage }: { stage: string }) {
  const cfg = STAGE_CONFIG[stage as keyof typeof STAGE_CONFIG] ?? STAGE_CONFIG.NEW;
  return (
    <span className={cn("inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full border", cfg.classes)}>
      {cfg.label}
    </span>
  );
}

export function ActivityIcon({ type }: { type: string }) {
  const cfg = ACTIVITY_CONFIG[type as keyof typeof ACTIVITY_CONFIG] ?? ACTIVITY_CONFIG.NOTE;
  return <span title={cfg.label}>{cfg.icon}</span>;
}

export { STATUS_CONFIG, STAGE_CONFIG, ACTIVITY_CONFIG };
