import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkCredits, deductCredit } from "@/lib/usage";
import { callOpenAI, parseJSON } from "@/lib/ai";

const Schema = z.object({
  unternehmen: z.string().min(2).max(200),
  prozess: z.string().min(10).max(600),
  probleme: z.string().min(5).max(500),
  mitarbeiter: z.string().max(100).optional(),
  tools: z.string().max(300).optional(),
});

export interface ProzessResult {
  analyse: string;
  engpaesse: Array<{
    titel: string;
    beschreibung: string;
    prioritaet: "hoch" | "mittel" | "niedrig";
  }>;
  optimierungen: Array<{
    massnahme: string;
    aufwand: "gering" | "mittel" | "hoch";
    nutzen: string;
  }>;
  tool_empfehlungen: string[];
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

  const { unternehmen, prozess, probleme, mitarbeiter, tools } = parsed.data;

  const raw = await callOpenAI(
    [
      {
        role: "system",
        content: `Du bist ein erfahrener Prozessoptimierungs-Berater (Lean Management / Business Process Management). Analysiere den beschriebenen Geschäftsprozess und identifiziere Engpässe sowie Verbesserungspotenziale. Antworte ausschließlich mit validem JSON:
{
  "analyse": "Gesamtanalyse des Prozesses in 2-3 Sätzen",
  "engpaesse": [
    {"titel": "Engpass-Bezeichnung", "beschreibung": "Was genau das Problem ist", "prioritaet": "hoch"},
    {"titel": "Engpass-Bezeichnung", "beschreibung": "Was genau das Problem ist", "prioritaet": "mittel"}
  ],
  "optimierungen": [
    {"massnahme": "Konkrete Maßnahme", "aufwand": "gering", "nutzen": "Was diese Maßnahme bringt"},
    {"massnahme": "Konkrete Maßnahme", "aufwand": "mittel", "nutzen": "Was diese Maßnahme bringt"}
  ],
  "tool_empfehlungen": ["Tool 1 mit Begründung", "Tool 2 mit Begründung"],
  "fazit": "Wichtigste Erkenntnis und empfohlener erster Schritt"
}`,
      },
      {
        role: "user",
        content: `Unternehmen: ${unternehmen}
Prozessbeschreibung: ${prozess}
Aktuelle Probleme: ${probleme}
${mitarbeiter ? `Teamgröße: ${mitarbeiter}` : ""}
${tools ? `Verwendete Tools: ${tools}` : ""}`,
      },
    ],
    { jsonMode: true, temperature: 0.6 }
  );

  const result = parseJSON<ProzessResult>(raw);
  await deductCredit(session.user.id);

  return NextResponse.json(result);
}
