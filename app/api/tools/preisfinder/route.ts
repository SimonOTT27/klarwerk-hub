import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  produkt: z.string().min(2).max(300),
  branche: z.string().min(2).max(100),
  zielgruppe: z.string().min(5).max(300),
  kosten: z.string().max(200).optional(),
  wettbewerber: z.string().max(300).optional(),
  positionierung: z.enum(["guenstig", "mittel", "premium"]),
});

export interface PreisfinderResult {
  empfohlener_preis: string;
  preisspanne: string;
  begruendung: string;
  strategie_name: string;
  strategie_beschreibung: string;
  marktvergleich: string;
  hinweise: string[];
  upsell_idee: string;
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

  const { produkt, branche, zielgruppe, kosten, wettbewerber, positionierung } = parsed.data;

  const posLabel: Record<string, string> = {
    guenstig: "Günstig / Einstiegspreisführer",
    mittel: "Mittelfeld / Preis-Leistung",
    premium: "Premium / Qualitätsführer",
  };

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Preisstratege und Marktanalyst. Empfehle eine Preisstrategie und einen konkreten Preispunkt auf Deutsch. Antworte ausschließlich mit validem JSON:
{
  "empfohlener_preis": "Konkreter Preisvorschlag z.B. 297 € oder 49 €/Monat",
  "preisspanne": "Realistischer Preiskorridor z.B. 249 € – 349 €",
  "begruendung": "Begründung des empfohlenen Preises in 2-3 Sätzen",
  "strategie_name": "Name der Preisstrategie z.B. Value-Based Pricing",
  "strategie_beschreibung": "Erklärung der Strategie und warum sie passt",
  "marktvergleich": "Einordnung in den Markt in 1-2 Sätzen",
  "hinweise": ["Preispsychologischer Tipp 1", "Preispsychologischer Tipp 2", "Tipp 3"],
  "upsell_idee": "Konkrete Idee für ein Upsell oder Premium-Paket"
}`,
      },
      {
        role: "user",
        content: `Produkt/Leistung: ${produkt}
Branche: ${branche}
Zielgruppe: ${zielgruppe}
Gewünschte Positionierung: ${posLabel[positionierung]}
${kosten ? `Kosten/Aufwand: ${kosten}` : ""}
${wettbewerber ? `Wettbewerber und deren Preise: ${wettbewerber}` : ""}`,
      },
    ],
    { jsonMode: true, temperature: 0.6 }
  );

  const result = parseJSON<PreisfinderResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
