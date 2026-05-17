import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const ContactSchema = z.object({
  name:     z.string().min(1).max(100),
  email:    z.string().email().optional().or(z.literal("")),
  phone:    z.string().max(40).optional().or(z.literal("")),
  company:  z.string().max(100).optional().or(z.literal("")),
  position: z.string().max(100).optional().or(z.literal("")),
  status:   z.enum(["LEAD", "PROSPECT", "CUSTOMER", "INACTIVE"]).optional(),
  notes:    z.string().max(2000).optional().or(z.literal("")),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const contacts = await prisma.contact.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    include: { _count: { select: { deals: true, activities: true } } },
  });

  return NextResponse.json(contacts);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Eingabe" }, { status: 400 });

  const { email, phone, company, position, notes, ...rest } = parsed.data;
  const contact = await prisma.contact.create({
    data: {
      ...rest,
      email:    email    || null,
      phone:    phone    || null,
      company:  company  || null,
      position: position || null,
      notes:    notes    || null,
      userId: session.user.id,
    },
  });

  return NextResponse.json(contact, { status: 201 });
}
