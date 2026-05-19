import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  url: z.string().min(4).max(200),
  branche: z.string().min(2).max(100),
  ziel: z.string().min(5).max(300),
  zielgruppe: z.string().min(5).max(200),
});

export interface WebsiteCheckResult {
  gesamtbewertung: string;
  kategorien: Array<{
    name: string;
    note: string;
    feedback: string;
  }>;
  staerken: string[];
  schwachstellen: string[];
  prioritaeten: string[];
  naechste_schritte: string[];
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

  const { url, branche, ziel, zielgruppe } = parsed.data;

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Web-Stratege und UX-Experte. Analysiere die beschriebene Website und gib eine strukturierte Bewertung auf Deutsch zurück. Benutze Schulnoten (A, B, C, D) für die Kategorien. Antworte ausschließlich mit validem JSON:
{
  "gesamtbewertung": "Gesamtbewertung in 2-3 Sätzen",
  "kategorien": [
    {"name": "Botschaft & Positionierung", "note": "B", "feedback": "Konkretes Feedback"},
    {"name": "Design & Vertrauen", "note": "A", "feedback": "Konkretes Feedback"},
    {"name": "SEO & Auffindbarkeit", "note": "C", "feedback": "Konkretes Feedback"},
    {"name": "Conversion & Call-to-Action", "note": "B", "feedback": "Konkretes Feedback"},
    {"name": "Mobile & Ladezeit", "note": "A", "feedback": "Konkretes Feedback"}
  ],
  "staerken": ["Stärke 1", "Stärke 2"],
  "schwachstellen": ["Schwachstelle 1", "Schwachstelle 2", "Schwachstelle 3"],
  "prioritaeten": ["Sofortmaßnahme 1", "Sofortmaßnahme 2"],
  "naechste_schritte": ["Schritt 1", "Schritt 2", "Schritt 3"]
}`,
      },
      {
        role: "user",
        content: `Website-URL: ${url}
Branche: ${branche}
Website-Ziel: ${ziel}
Zielgruppe: ${zielgruppe}

Bitte analysiere diese Website anhand der URL und der beschriebenen Informationen.`,
      },
    ],
    { jsonMode: true, temperature: 0.6 }
  );

  const result = parseJSON<WebsiteCheckResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
