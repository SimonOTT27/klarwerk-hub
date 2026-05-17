import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const ActivitySchema = z.object({
  contactId: z.string().optional().or(z.literal("")),
  type:      z.enum(["NOTE", "EMAIL", "CALL", "MEETING"]),
  content:   z.string().min(1).max(2000),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = ActivitySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Eingabe" }, { status: 400 });

  const { contactId, ...rest } = parsed.data;
  const activity = await prisma.activity.create({
    data: {
      ...rest,
      contactId: contactId || null,
      userId: session.user.id,
    },
  });

  return NextResponse.json(activity, { status: 201 });
}
