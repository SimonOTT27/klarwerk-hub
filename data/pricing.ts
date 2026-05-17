export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;           // € / Monat, 0 = kostenlos
  priceYearly?: number;    // optional: Jahrespreis pro Monat
  description: string;
  credits: number;         // Analysen pro Monat
  highlighted: boolean;    // "Beliebt"-Badge
  cta: string;
  ctaHref: string;
  features: PricingFeature[];
}

export const VEYRA_SCOUT_PRICING: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description: "Zum Kennenlernen und Testen.",
    credits: 2,
    highlighted: false,
    cta: "Kostenlos starten",
    ctaHref: "/register",
    features: [
      { text: "2 Marktanalysen pro Monat", included: true },
      { text: "Basis-Auswertung", included: true },
      { text: "Registrierung erforderlich", included: true },
      { text: "PDF-Export", included: false },
      { text: "Wettbewerbsanalyse", included: false },
      { text: "Branchenvorlagen", included: false },
    ],
  },
  {
    id: "starter",
    name: "Starter",
    price: 19,
    description: "Für Gründer und Selbstständige.",
    credits: 20,
    highlighted: false,
    cta: "Starter wählen",
    ctaHref: "/register?plan=starter",
    features: [
      { text: "20 Marktanalysen pro Monat", included: true },
      { text: "Vollständige Auswertung", included: true },
      { text: "PDF-Export", included: true },
      { text: "Wettbewerbsanalyse", included: true },
      { text: "Zielgruppenanalyse", included: true },
      { text: "Branchenvorlagen", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 49,
    description: "Für wachsende Teams und Agenturen.",
    credits: 100,
    highlighted: true,
    cta: "Pro wählen",
    ctaHref: "/register?plan=pro",
    features: [
      { text: "100 Marktanalysen pro Monat", included: true },
      { text: "Erweiterte Marktanalyse", included: true },
      { text: "Chancen- und Risikoanalyse", included: true },
      { text: "Analyse-Historie", included: true },
      { text: "PDF- und DOCX-Export", included: true },
      { text: "Branchenvorlagen", included: true },
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 149,
    description: "Für Unternehmen mit hohem Analysebedarf.",
    credits: 500,
    highlighted: false,
    cta: "Business wählen",
    ctaHref: "/register?plan=business",
    features: [
      { text: "500 Marktanalysen pro Monat", included: true },
      { text: "Mehrere Nutzer", included: true },
      { text: "Projekt- und Kundenordner", included: true },
      { text: "White-Label-Export", included: true },
      { text: "Priorisierter Support", included: true },
      { text: "API-Zugriff (optional)", included: true },
    ],
  },
];

export const KLARWERK_CRM_PRICING: PricingTier[] = [
  {
    id: "crm-free",
    name: "Free",
    price: 0,
    description: "Zum Einstieg — für Einzelpersonen.",
    credits: 0,
    highlighted: false,
    cta: "Kostenlos starten",
    ctaHref: "/register",
    features: [
      { text: "Bis zu 25 Kontakte", included: true },
      { text: "Bis zu 10 Deals", included: true },
      { text: "Aktivitäten (Notizen)", included: true },
      { text: "Basis-Pipeline", included: true },
      { text: "Alle Aktivitätstypen", included: false },
      { text: "CSV-Export", included: false },
    ],
  },
  {
    id: "crm-starter",
    name: "Starter",
    price: 9,
    description: "Für Selbstständige und kleine Teams.",
    credits: 0,
    highlighted: false,
    cta: "Starter wählen",
    ctaHref: "/register?plan=starter",
    features: [
      { text: "Bis zu 250 Kontakte", included: true },
      { text: "Unbegrenzte Deals", included: true },
      { text: "Alle Aktivitätstypen", included: true },
      { text: "CSV-Export", included: true },
      { text: "Auswertungen & KPIs", included: false },
      { text: "Team-Zugang", included: false },
    ],
  },
  {
    id: "crm-pro",
    name: "Pro",
    price: 29,
    description: "Für wachsende Vertriebsteams.",
    credits: 0,
    highlighted: true,
    cta: "Pro wählen",
    ctaHref: "/register?plan=pro",
    features: [
      { text: "Unbegrenzte Kontakte", included: true },
      { text: "Erweiterte Pipeline-Ansichten", included: true },
      { text: "Auswertungen & KPIs", included: true },
      { text: "CSV & Excel-Export", included: true },
      { text: "Priorisierter Support", included: true },
      { text: "Team-Zugang", included: false },
    ],
  },
  {
    id: "crm-business",
    name: "Business",
    price: 79,
    description: "Für Teams mit mehreren Nutzern.",
    credits: 0,
    highlighted: false,
    cta: "Business wählen",
    ctaHref: "/register?plan=business",
    features: [
      { text: "Bis zu 5 Nutzer", included: true },
      { text: "Rollen & Berechtigungen", included: true },
      { text: "API-Zugriff", included: true },
      { text: "Custom Fields", included: true },
      { text: "White-Label-Export", included: true },
      { text: "Dedizierter Support", included: true },
    ],
  },
];

export const WHY_FEATURES = [
  {
    icon: "⚡",
    title: "Alles an einem Ort",
    description:
      "Marktanalyse, CRM und ERP unter einer einheitlichen Oberfläche — ein Login, ein Dashboard, alle Tools.",
  },
  {
    icon: "📈",
    title: "Schnelle Entscheidungen durch klare Daten",
    description:
      "Keine langen Recherchen mehr. KI-gestützte Analysen liefern dir in Minuten die Grundlage für fundierte Entscheidungen.",
  },
  {
    icon: "🔧",
    title: "Skalierbar vom Einzeltool bis zum ERP",
    description:
      "Starte mit einem Tool, füge weitere hinzu — wenn du bereit bist. Klarwerk Digital wächst mit deinem Unternehmen.",
  },
];
