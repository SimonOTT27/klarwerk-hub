import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { SignJWT } from "jose";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const user = session.user as {
    id?: string;
    email?: string | null;
    name?: string | null;
    plan?: string;
    credits?: number;
  };

  const secret = new TextEncoder().encode(process.env.SSO_SECRET!);
  const token = await new SignJWT({
    email: user.email,
    name: user.name,
    plan: user.plan ?? "FREE",
    credits: user.credits ?? 0,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("60s")
    .sign(secret);

  const miUrl =
    process.env.NEXT_PUBLIC_VEYRA_SCOUT_URL ?? "https://analyse.klarwerk-digital.de";

  return NextResponse.redirect(`${miUrl}/sso?token=${token}`);
}
