import type { Plan } from "./config";

export type ToolStatus = "live" | "beta" | "coming-soon";

export interface HubTool {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryId: string;
  icon: string;
  colorHex: string;
  status: ToolStatus;
  minPlan: Plan | null;
  creditCost: number;
  href: string;
  isApiRoute?: boolean;
  isExternal?: boolean;
}

export interface ToolCategory {
  id: string;
  label: string;
  icon: string;
  tools: HubTool[];
}

export const ALL_TOOLS: HubTool[] = [
  // ── Analyse & Markt ─────────────────────────────────────────────────
  {
    id: "marktcheck",
    name: "Marktcheck",
    description: "KI-gestützte Marktanalyse: Zielgruppe, Wettbewerber, Positionierung und Chancen in Minuten.",
    category: "Analyse & Markt",
    categoryId: "analyse",
    icon: "📊",
    colorHex: "#10b981",
    status: "live",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/api/sso",
    isApiRoute: true,
  },
  {
    id: "business-check",
    name: "Business Check-up",
    description: "Analysiere dein Unternehmen auf Stärken, Schwächen, Chancen und konkrete Handlungsempfehlungen.",
    category: "Analyse & Markt",
    categoryId: "analyse",
    icon: "🏥",
    colorHex: "#6366f1",
    status: "live",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/hub/tools/business-check",
  },
  {
    id: "kundenavatar",
    name: "Kundenavatar",
    description: "Erstelle detaillierte Kundenprofile mit Zielen, Herausforderungen und Kaufmotiven.",
    category: "Analyse & Markt",
    categoryId: "analyse",
    icon: "🎯",
    colorHex: "#f59e0b",
    status: "live",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/hub/tools/kundenavatar",
  },
  {
    id: "konkurrenz",
    name: "Konkurrenzanalyse",
    description: "Vergleiche deine Wettbewerber systematisch und finde unbesetzte Marktpositionen.",
    category: "Analyse & Markt",
    categoryId: "analyse",
    icon: "⚔️",
    colorHex: "#ef4444",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },

  // ── Strategie & Planung ─────────────────────────────────────────────
  {
    id: "businessplan",
    name: "Businessplan Light",
    description: "Erstelle einen strukturierten Businessplan-Entwurf in Minuten — von der Idee bis zur Finanzierung.",
    category: "Strategie & Planung",
    categoryId: "strategie",
    icon: "📋",
    colorHex: "#8b5cf6",
    status: "live",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/hub/tools/businessplan",
  },
  {
    id: "preisfinder",
    name: "Preisfinder",
    description: "Finde den optimalen Preis für dein Produkt oder deine Dienstleistung — mit Marktvergleich und Strategie.",
    category: "Strategie & Planung",
    categoryId: "strategie",
    icon: "💰",
    colorHex: "#10b981",
    status: "live",
    minPlan: null,
    creditCost: 1,
    href: "/hub/tools/preisfinder",
  },
  {
    id: "prozess-scanner",
    name: "Prozess-Scanner",
    description: "Identifiziere Engpässe und Ineffizienzen in deinen Geschäftsprozessen und erhalte Optimierungsvorschläge.",
    category: "Strategie & Planung",
    categoryId: "strategie",
    icon: "🔍",
    colorHex: "#3b82f6",
    status: "live",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/hub/tools/prozess-scanner",
  },
  {
    id: "swot",
    name: "SWOT-Analyse",
    description: "Strukturierte Stärken-Schwächen-Chancen-Risiken-Analyse für dein Unternehmen oder Projekt.",
    category: "Strategie & Planung",
    categoryId: "strategie",
    icon: "🧩",
    colorHex: "#f59e0b",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },

  // ── Vertrieb & CRM ──────────────────────────────────────────────────
  {
    id: "crm",
    name: "Office Lite CRM",
    description: "Verwalte Leads, Kontakte, Angebote und Follow-ups — einfach und übersichtlich.",
    category: "Vertrieb & CRM",
    categoryId: "vertrieb",
    icon: "👥",
    colorHex: "#8b5cf6",
    status: "live",
    minPlan: null,
    creditCost: 0,
    href: "/hub/crm",
  },
  {
    id: "angebot",
    name: "Angebotsgenerator",
    description: "Erstelle professionelle Angebote und Leistungsbeschreibungen in Sekunden — direkt zum Kopieren.",
    category: "Vertrieb & CRM",
    categoryId: "vertrieb",
    icon: "📝",
    colorHex: "#06b6d4",
    status: "live",
    minPlan: null,
    creditCost: 1,
    href: "/hub/tools/angebot",
  },
  {
    id: "email-gen",
    name: "E-Mail-Generator",
    description: "Erstelle überzeugende Kunden-E-Mails, Follow-ups und Akquise-Nachrichten mit KI.",
    category: "Vertrieb & CRM",
    categoryId: "vertrieb",
    icon: "✉️",
    colorHex: "#6366f1",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },
  {
    id: "pitch-deck",
    name: "Pitch-Deck Outline",
    description: "Strukturierte Gliederung für Investoren-Pitches, Präsentationen und Verkaufsdemos.",
    category: "Vertrieb & CRM",
    categoryId: "vertrieb",
    icon: "🎤",
    colorHex: "#ec4899",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },

  // ── Marketing & Web ─────────────────────────────────────────────────
  {
    id: "website-check",
    name: "Website-Check",
    description: "Analysiere deine Website auf SEO, Botschaft, Conversion und Nutzerfreundlichkeit.",
    category: "Marketing & Web",
    categoryId: "marketing",
    icon: "🌐",
    colorHex: "#10b981",
    status: "live",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/hub/tools/website-check",
  },
  {
    id: "schreibassistent",
    name: "KI-Schreibassistent",
    description: "Texte für Website, Social Media, Blog und E-Mails — auf Knopfdruck und auf deine Marke zugeschnitten.",
    category: "Marketing & Web",
    categoryId: "marketing",
    icon: "✍️",
    colorHex: "#f59e0b",
    status: "beta",
    minPlan: "STARTER",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },
  {
    id: "social-media",
    name: "Social Media Starter",
    description: "Erstelle Beiträge, Captions und Content-Ideen für Instagram, LinkedIn und mehr.",
    category: "Marketing & Web",
    categoryId: "marketing",
    icon: "📱",
    colorHex: "#ec4899",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },
  {
    id: "positionierung",
    name: "Positionierungsanalyse",
    description: "Schärfe deine Marktposition und finde eine klare Differenzierungsstrategie gegenüber Wettbewerbern.",
    category: "Marketing & Web",
    categoryId: "marketing",
    icon: "🎯",
    colorHex: "#3b82f6",
    status: "beta",
    minPlan: "BUSINESS",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },

  // ── Dokumente & Recht ───────────────────────────────────────────────
  {
    id: "stellenanzeige",
    name: "Stellenanzeigen-Generator",
    description: "Erstelle ansprechende Stellenanzeigen, die qualifizierte Bewerber ansprechen.",
    category: "Dokumente & Recht",
    categoryId: "dokumente",
    icon: "💼",
    colorHex: "#6366f1",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },
  {
    id: "rechnungsvorlage",
    name: "Rechnungsvorlage",
    description: "Generiere Rechnungsvorlagen und Texte für deine Buchhaltung und Kundenkommunikation.",
    category: "Dokumente & Recht",
    categoryId: "dokumente",
    icon: "🧾",
    colorHex: "#10b981",
    status: "beta",
    minPlan: "PRO",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },
  {
    id: "datenschutz",
    name: "Datenschutz-Check",
    description: "Überprüfe deinen Datenschutzauftritt auf häufige Lücken und erhalte Handlungsempfehlungen.",
    category: "Dokumente & Recht",
    categoryId: "dokumente",
    icon: "🔒",
    colorHex: "#ef4444",
    status: "beta",
    minPlan: "BUSINESS",
    creditCost: 1,
    href: "/hub/tools/coming-soon",
  },
  {
    id: "abrechnung",
    name: "Abrechnung & Paket",
    description: "Paket verwalten, Upgrades und Rechnungshistorie.",
    category: "Dokumente & Recht",
    categoryId: "dokumente",
    icon: "💳",
    colorHex: "#6366f1",
    status: "live",
    minPlan: null,
    creditCost: 0,
    href: "/hub/account",
  },
];

export const TOOL_CATEGORIES: Omit<ToolCategory, "tools">[] = [
  { id: "analyse",   label: "Analyse & Markt",     icon: "📊" },
  { id: "strategie", label: "Strategie & Planung",  icon: "♟️" },
  { id: "vertrieb",  label: "Vertrieb & CRM",       icon: "🤝" },
  { id: "marketing", label: "Marketing & Web",      icon: "📣" },
  { id: "dokumente", label: "Dokumente & Recht",    icon: "📁" },
];

export function getToolsByCategory(): ToolCategory[] {
  return TOOL_CATEGORIES.map((cat) => ({
    ...cat,
    tools: ALL_TOOLS.filter((t) => t.categoryId === cat.id),
  }));
}

export function getTool(id: string): HubTool | undefined {
  return ALL_TOOLS.find((t) => t.id === id);
}
