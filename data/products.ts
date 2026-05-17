export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  color: string;          // Tailwind CSS color class prefix for accent
  colorHex: string;       // Hex for inline styles / non-Tailwind usage
  gradient: string;       // Tailwind gradient classes
  icon: string;           // Emoji or icon identifier
  cta: string;
  href: string;
  status: "live" | "beta" | "coming-soon";
  hubHref?: string;       // Internal hub link after login
  ssoPath?: string;       // Hub-internal SSO route for seamless login
}

export const PRODUCTS: Product[] = [
  {
    id: "veyra-scout",
    name: "Veyra Scout",
    tagline: "KI-gestützte Marktanalyse",
    description:
      "Analysiere Zielgruppen, Wettbewerber, Marktchancen und Positionierung in wenigen Minuten — mit strukturierten KI-Berichten und PDF-Export.",
    category: "Marktanalyse",
    color: "emerald",
    colorHex: "#10b981",
    gradient: "from-emerald-500 to-teal-600",
    icon: "📊",
    cta: "Marktanalyse starten",
    href: "/products/veyra-scout",
    hubHref: process.env.NEXT_PUBLIC_VEYRA_SCOUT_URL ?? "https://analyse.klarwerk-digital.de",
    ssoPath: "/api/sso",
    status: "live",
  },
  {
    id: "velora-one",
    name: "Velora One",
    tagline: "Vollwertiges ERP-System",
    description:
      "Das zentrale Betriebssystem für Kunden, Aufträge, Produkte, Prozesse, Auswertungen und Unternehmenssteuerung.",
    category: "ERP",
    color: "blue",
    colorHex: "#3b82f6",
    gradient: "from-blue-500 to-indigo-600",
    icon: "🏗️",
    cta: "ERP entdecken",
    href: "/products/velora-one",
    status: "coming-soon",
  },
  {
    id: "klarwerk-crm",
    name: "Klarwerk CRM",
    tagline: "Mini-CRM / Kundenverwaltung",
    description:
      "Verwalte Leads, Kontakte, Angebote und Follow-ups einfach und übersichtlich — ohne Overhead, direkt einsatzbereit.",
    category: "CRM",
    color: "violet",
    colorHex: "#8b5cf6",
    gradient: "from-violet-500 to-purple-600",
    icon: "👥",
    cta: "CRM öffnen",
    href: "/hub/crm",
    hubHref: "/hub/crm",
    status: "live",
  },
  {
    id: "weitere",
    name: "Weitere Systeme",
    tagline: "Coming Soon",
    description:
      "Neue Klarwerk-Tools für Automatisierung, Analyse und Wachstum. Trag dich ein und erfahre als Erster, wenn neue Produkte live gehen.",
    category: "Neu",
    color: "slate",
    colorHex: "#64748b",
    gradient: "from-slate-500 to-slate-600",
    icon: "🚀",
    cta: "Benachrichtigen lassen",
    href: "#newsletter",
    status: "coming-soon",
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
