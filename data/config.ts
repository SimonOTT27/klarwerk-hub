export type Plan = "FREE" | "STARTER" | "PRO" | "BUSINESS" | "ENTERPRISE";

export const PLAN_RANK: Record<Plan, number> = {
  FREE: 0,
  STARTER: 1,
  PRO: 2,
  BUSINESS: 3,
  ENTERPRISE: 4,
};

export const PLAN_CREDITS: Record<Plan, number> = {
  FREE: 2,
  STARTER: 20,
  PRO: 100,
  BUSINESS: 500,
  ENTERPRISE: -1,
};

export const PLAN_LABEL: Record<Plan, string> = {
  FREE: "Free",
  STARTER: "Starter",
  PRO: "Pro",
  BUSINESS: "Business",
  ENTERPRISE: "Enterprise",
};

export const PLAN_COLOR: Record<Plan, string> = {
  FREE:       "text-slate-400 bg-slate-500/10 border-slate-500/20",
  STARTER:    "text-blue-400 bg-blue-500/10 border-blue-500/20",
  PRO:        "text-violet-400 bg-violet-500/10 border-violet-500/20",
  BUSINESS:   "text-amber-400 bg-amber-500/10 border-amber-500/20",
  ENTERPRISE: "text-rose-400 bg-rose-500/10 border-rose-500/20",
};

export function planAtLeast(userPlan: string, minPlan: Plan): boolean {
  return (PLAN_RANK[userPlan as Plan] ?? 0) >= PLAN_RANK[minPlan];
}

export interface PlatformTier {
  id: Plan;
  name: string;
  price: number;
  priceYearly?: number;
  description: string;
  credits: number;
  highlighted: boolean;
  cta: string;
  ctaHref: string;
  features: { text: string; included: boolean }[];
  badge?: string;
}

export const PLATFORM_PRICING: PlatformTier[] = [
  {
    id: "FREE",
    name: "Free",
    price: 0,
    description: "Zum Kennenlernen — alle Tools, 2 KI-Nutzungen.",
    credits: 2,
    highlighted: false,
    cta: "Kostenlos starten",
    ctaHref: "/register",
    features: [
      { text: "2 KI-Analysen pro Monat", included: true },
      { text: "Office Lite CRM (25 Kontakte)", included: true },
      { text: "Angebotsgenerator (1 Nutzung)", included: true },
      { text: "Preisfinder (1 Nutzung)", included: true },
      { text: "Marktanalyse (Veyra Scout)", included: false },
      { text: "PDF-Export", included: false },
      { text: "Alle KI-Tools", included: false },
    ],
  },
  {
    id: "STARTER",
    name: "Starter",
    price: 19,
    priceYearly: 15,
    description: "Für Gründer und Selbstständige.",
    credits: 20,
    highlighted: false,
    cta: "Starter wählen",
    ctaHref: "/register?plan=starter",
    features: [
      { text: "20 KI-Analysen pro Monat", included: true },
      { text: "Alle KI-Tools freigeschaltet", included: true },
      { text: "Veyra Scout Marktanalyse", included: true },
      { text: "Office Lite CRM (unbegrenzt)", included: true },
      { text: "Business Check-up & Website-Check", included: true },
      { text: "PDF-Export", included: false },
      { text: "Beta-Tools", included: false },
    ],
  },
  {
    id: "PRO",
    name: "Pro",
    price: 49,
    priceYearly: 39,
    description: "Für wachsende Teams und Agenturen.",
    credits: 100,
    highlighted: true,
    badge: "Beliebt",
    cta: "Pro wählen",
    ctaHref: "/register?plan=pro",
    features: [
      { text: "100 KI-Analysen pro Monat", included: true },
      { text: "Alle Starter-Features", included: true },
      { text: "PDF- & Textexport", included: true },
      { text: "Prozess-Scanner", included: true },
      { text: "Alle Beta-Tools (früher Zugang)", included: true },
      { text: "Konkurrenzanalyse", included: true },
      { text: "Priorisierter Support", included: false },
    ],
  },
  {
    id: "BUSINESS",
    name: "Business",
    price: 129,
    priceYearly: 99,
    description: "Für Unternehmen mit hohem Bedarf.",
    credits: 500,
    highlighted: false,
    cta: "Business wählen",
    ctaHref: "/register?plan=business",
    features: [
      { text: "500 KI-Analysen pro Monat", included: true },
      { text: "Alle Pro-Features", included: true },
      { text: "Datenschutz-Check", included: true },
      { text: "White-Label-Export", included: true },
      { text: "Priorisierter Support", included: true },
      { text: "Nutzerverwaltung (bald)", included: true },
      { text: "API-Zugriff (bald)", included: true },
    ],
  },
];

export const ENTERPRISE_TIER: PlatformTier = {
  id: "ENTERPRISE",
  name: "Enterprise / Velora One",
  price: 499,
  description: "Individuell. Auf Anfrage.",
  credits: -1,
  highlighted: false,
  cta: "Kontakt aufnehmen",
  ctaHref: "/anfrage",
  features: [
    { text: "Unbegrenzte KI-Nutzung", included: true },
    { text: "Vollständiges ERP-System", included: true },
    { text: "Dedizierter Account Manager", included: true },
    { text: "On-Premise-Option", included: true },
    { text: "Custom Integrationen", included: true },
    { text: "SLA-Garantie", included: true },
    { text: "White-Label komplett", included: true },
  ],
};
