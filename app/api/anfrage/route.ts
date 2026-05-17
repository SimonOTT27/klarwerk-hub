import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const Schema = z.object({
  name:        z.string().min(2).max(100),
  email:       z.string().email(),
  phone:       z.string().max(40).optional().or(z.literal("")),
  company:     z.string().max(100).optional().or(z.literal("")),
  projectType: z.string().min(1),
  features:    z.string().min(10).max(5000),
  design:      z.string().max(2000).optional().or(z.literal("")),
  budget:      z.string().optional().or(z.literal("")),
  timeline:    z.string().optional().or(z.literal("")),
  message:     z.string().max(2000).optional().or(z.literal("")),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Bitte alle Pflichtfelder ausfüllen." }, { status: 400 });
  }

  const inquiry = await prisma.inquiry.create({ data: parsed.data });
  return NextResponse.json({ id: inquiry.id }, { status: 201 });
}
