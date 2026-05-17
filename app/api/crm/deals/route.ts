import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const DealSchema = z.object({
  title:     z.string().min(1).max(200),
  contactId: z.string().optional().or(z.literal("")),
  value:     z.number().min(0).optional(),
  stage:     z.enum(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST"]).optional(),
  notes:     z.string().max(2000).optional().or(z.literal("")),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const deals = await prisma.deal.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    include: { contact: { select: { id: true, name: true, company: true } } },
  });

  return NextResponse.json(deals);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = DealSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Eingabe" }, { status: 400 });

  const { contactId, notes, ...rest } = parsed.data;
  const deal = await prisma.deal.create({
    data: {
      ...rest,
      contactId: contactId || null,
      notes:     notes     || null,
      userId: session.user.id,
    },
    include: { contact: { select: { id: true, name: true, company: true } } },
  });

  return NextResponse.json(deal, { status: 201 });
}
