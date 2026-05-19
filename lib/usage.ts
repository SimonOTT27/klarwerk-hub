import { prisma } from "./prisma";
import { PLAN_CREDITS } from "@/data/config";
import type { Plan } from "@/data/config";

export interface CreditCheckResult {
  allowed: boolean;
  credits: number;
  reason?: string;
}

export async function checkCredits(userId: string): Promise<CreditCheckResult> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true, plan: true, creditsReset: true },
  });

  if (!user) return { allowed: false, credits: 0, reason: "Nutzer nicht gefunden." };

  const plan = user.plan as Plan;
  const maxCredits = PLAN_CREDITS[plan] ?? 2;

  // Check monthly reset
  const resetDate = new Date(user.creditsReset);
  const now = new Date();
  const needsReset =
    now.getFullYear() > resetDate.getFullYear() ||
    now.getMonth() > resetDate.getMonth();

  if (needsReset) {
    await prisma.user.update({
      where: { id: userId },
      data: { credits: maxCredits, creditsReset: now },
    });
    return { allowed: true, credits: maxCredits };
  }

  if (user.credits <= 0) {
    return {
      allowed: false,
      credits: 0,
      reason: "Keine Credits mehr. Upgrade für mehr Analysen.",
    };
  }

  return { allowed: true, credits: user.credits };
}

export async function deductCredit(userId: string): Promise<number> {
  const updated = await prisma.user.update({
    where: { id: userId },
    data: { credits: { decrement: 1 } },
    select: { credits: true },
  });
  return updated.credits;
}

export async function refundCredit(userId: string): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: { credits: { increment: 1 } },
  });
}
