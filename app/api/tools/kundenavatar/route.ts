import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  branche: z.string().min(2).max(100),
  angebot: z.string().min(5).max(400),
  zielgruppe: z.string().min(5).max(300),
  problem: z.string().min(5).max(400),
});

export interface KundenavtarResult {
  name: string;
  alter: string;
  beruf: string;
  familienstand: string;
  motto: string;
  ziele: string[];
  herausforderungen: string[];
  kaufmotive: string[];
  einwaende: string[];
  kanaele: string[];
  ansprache: string;
  beispiel_botschaft: string;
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

  const { branche, angebot, zielgruppe, problem } = parsed.data;

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Marketing-Stratege. Erstelle einen detaillierten Kundenavatar (Buyer Persona) auf Deutsch. Der Avatar soll realistisch und spezifisch sein. Antworte ausschließlich mit validem JSON:
{
  "name": "Fiktiver Name der Persona",
  "alter": "Altersrange z.B. 35-45 Jahre",
  "beruf": "Beruf und Position",
  "familienstand": "Familienstand und Lebenssituation",
  "motto": "Kurzes Lebensmotto oder Zitat der Persona",
  "ziele": ["Ziel 1", "Ziel 2", "Ziel 3"],
  "herausforderungen": ["Herausforderung 1", "Herausforderung 2", "Herausforderung 3"],
  "kaufmotive": ["Kaufmotiv 1", "Kaufmotiv 2", "Kaufmotiv 3"],
  "einwaende": ["Einwand 1", "Einwand 2"],
  "kanaele": ["Kanal 1", "Kanal 2", "Kanal 3"],
  "ansprache": "Wie du diese Person am besten ansprichst (2-3 Sätze)",
  "beispiel_botschaft": "Eine konkrete Marketing-Botschaft die diese Person anspricht"
}`,
      },
      {
        role: "user",
        content: `Branche: ${branche}
Angebot/Produkt: ${angebot}
Beschreibung der Zielgruppe: ${zielgruppe}
Problem das gelöst wird: ${problem}`,
      },
    ],
    { jsonMode: true, temperature: 0.75 }
  );

  const result = parseJSON<KundenavtarResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
