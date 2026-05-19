import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  unternehmen: z.string().min(2).max(200),
  leistung: z.string().min(5).max(500),
  zielkunde: z.string().min(5).max(300),
  preis: z.string().min(1).max(100),
  besonderheit: z.string().max(400).optional(),
});

export interface AngebotResult {
  betreff: string;
  anrede: string;
  einleitung: string;
  leistungen: string[];
  mehrwert: string;
  preis_abschnitt: string;
  abschluss: string;
  ps: string;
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

  const { unternehmen, leistung, zielkunde, preis, besonderheit } = parsed.data;

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Vertriebstexter. Erstelle ein professionelles, überzeugendes Angebot auf Deutsch. Das Angebot soll professionell aber persönlich klingen. Antworte ausschließlich mit validem JSON:
{
  "betreff": "Kurzer, konkreter Betreff für die E-Mail",
  "anrede": "Professionelle Anrede",
  "einleitung": "Einstieg der direkt den Mehrwert kommuniziert (2-3 Sätze)",
  "leistungen": ["Leistung 1 mit Nutzen", "Leistung 2 mit Nutzen", "Leistung 3 mit Nutzen"],
  "mehrwert": "Absatz der erklärt warum genau dieses Angebot (2-3 Sätze)",
  "preis_abschnitt": "Natürlicher Preisabsatz mit Rechtfertigung",
  "abschluss": "Klarer Call-to-Action Abschluss",
  "ps": "Optionales P.S. das Dringlichkeit oder Vertrauen stärkt"
}`,
      },
      {
        role: "user",
        content: `Mein Unternehmen/Name: ${unternehmen}
Leistung/Produkt: ${leistung}
Für wen: ${zielkunde}
Preis: ${preis}
${besonderheit ? `Besonderheit/USP: ${besonderheit}` : ""}`,
      },
    ],
    { jsonMode: true, temperature: 0.7 }
  );

  const result = parseJSON<AngebotResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
