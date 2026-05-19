import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  idee: z.string().min(10).max(500),
  branche: z.string().min(2).max(100),
  zielgruppe: z.string().min(5).max(300),
  alleinstellung: z.string().min(5).max(400),
  gruender: z.string().min(2).max(200),
  finanzierungsbedarf: z.string().max(200).optional(),
});

export interface BusinessplanResult {
  zusammenfassung: string;
  sektionen: Array<{
    titel: string;
    inhalt: string;
  }>;
  naechste_schritte: string[];
  hinweis: string;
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

  const { idee, branche, zielgruppe, alleinstellung, gruender, finanzierungsbedarf } = parsed.data;

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Startup-Berater und Business-Planer. Erstelle einen strukturierten Businessplan-Entwurf auf Deutsch. Der Plan soll realistisch, konkret und umsetzbar sein. Antworte ausschließlich mit validem JSON:
{
  "zusammenfassung": "Executive Summary in 3-4 prägnanten Sätzen",
  "sektionen": [
    {"titel": "1. Geschäftsidee & Problemlösung", "inhalt": "Detaillierter Abschnitt..."},
    {"titel": "2. Zielmarkt & Zielgruppe", "inhalt": "Detaillierter Abschnitt..."},
    {"titel": "3. Alleinstellungsmerkmal (USP)", "inhalt": "Detaillierter Abschnitt..."},
    {"titel": "4. Geschäftsmodell & Einnahmen", "inhalt": "Detaillierter Abschnitt..."},
    {"titel": "5. Marketing & Vertriebsstrategie", "inhalt": "Detaillierter Abschnitt..."},
    {"titel": "6. Team & Kompetenzen", "inhalt": "Detaillierter Abschnitt..."},
    {"titel": "7. Finanzplanung (Kurzübersicht)", "inhalt": "Detaillierter Abschnitt..."}
  ],
  "naechste_schritte": ["Schritt 1", "Schritt 2", "Schritt 3", "Schritt 4"],
  "hinweis": "Wichtiger Hinweis zur Nutzung dieses Plans"
}`,
      },
      {
        role: "user",
        content: `Geschäftsidee: ${idee}
Branche: ${branche}
Zielgruppe: ${zielgruppe}
Alleinstellung/USP: ${alleinstellung}
Gründer/Team: ${gruender}
${finanzierungsbedarf ? `Finanzierungsbedarf: ${finanzierungsbedarf}` : ""}`,
      },
    ],
    { jsonMode: true, temperature: 0.65, maxTokens: 3000 }
  );

  const result = parseJSON<BusinessplanResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
