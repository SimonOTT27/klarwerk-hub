import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { authConfig } from "@/auth.config";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = LoginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user?.password) return null;

        const valid = await bcrypt.compare(parsed.data.password, user.password);
        if (!valid) return null;

        return { id: user.id, name: user.name, email: user.email, plan: user.plan, credits: user.credits, isAdmin: user.isAdmin };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user }) {
      // On initial sign-in, user object is present
      if (user) {
        token.id      = user.id;
        token.plan    = (user as { plan?: string }).plan ?? "FREE";
        token.credits = (user as { credits?: number }).credits ?? 2;
      }
      // Always fetch isAdmin fresh from DB so it stays current
      if (token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { isAdmin: true, plan: true, credits: true },
        });
        if (dbUser) {
          token.isAdmin  = dbUser.isAdmin;
          token.plan     = dbUser.plan;
          token.credits  = dbUser.credits;
        }
      }
      return token;
    },
  },
});
