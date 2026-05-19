import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  unternehmen: z.string().min(2).max(200),
  branche: z.string().min(2).max(100),
  angebot: z.string().min(10).max(500),
  zielgruppe: z.string().min(5).max(300),
  herausforderung: z.string().min(5).max(500),
});

export interface BusinessCheckResult {
  gesamtbewertung: string;
  staerken: string[];
  schwaechen: string[];
  chancen: string[];
  risiken: string[];
  empfehlungen: string[];
  fazit: string;
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Ungültige Eingabe." }, { status: 400 });
  }

  const check = await checkCredits(session.user.id);
  if (!check.allowed) {
    return NextResponse.json({ error: check.reason }, { status: 402 });
  }

  const { unternehmen, branche, angebot, zielgruppe, herausforderung } = parsed.data;

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Unternehmensberater. Analysiere das beschriebene Unternehmen und gib eine strukturierte Bewertung auf Deutsch zurück. Antworte ausschließlich mit validem JSON in dieser exakten Struktur:
{
  "gesamtbewertung": "Eine prägnante Gesamtbewertung in 2-3 Sätzen",
  "staerken": ["Stärke 1", "Stärke 2", "Stärke 3"],
  "schwaechen": ["Schwäche 1", "Schwäche 2", "Schwäche 3"],
  "chancen": ["Chance 1", "Chance 2", "Chance 3"],
  "risiken": ["Risiko 1", "Risiko 2", "Risiko 3"],
  "empfehlungen": ["Empfehlung 1", "Empfehlung 2", "Empfehlung 3", "Empfehlung 4"],
  "fazit": "Konkretes Fazit mit dem wichtigsten nächsten Schritt"
}`,
      },
      {
        role: "user",
        content: `Unternehmen: ${unternehmen}
Branche: ${branche}
Angebot/Produkt: ${angebot}
Zielgruppe: ${zielgruppe}
Größte Herausforderung: ${herausforderung}`,
      },
    ],
    { jsonMode: true, temperature: 0.6 }
  );

  const result = parseJSON<BusinessCheckResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
