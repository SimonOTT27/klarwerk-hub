"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import KlarwerkLogo from "@/components/ui/KlarwerkLogo";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    setLoading(false);
    if (result?.error) {
      setError("E-Mail oder Passwort falsch.");
    } else {
      router.push("/hub");
    }
  }

  return (
    <div>
      <div className="mb-7">
        <KlarwerkLogo size={32} variant="hub" />
      </div>

      <h1 className="text-xl font-bold text-white mb-1">Willkommen zurück</h1>
      <p className="text-slate-500 text-sm mb-7">Melde dich an, um deine Tools zu nutzen.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">E-Mail</label>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3 text-sm text-white placeholder-slate-700 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.05] transition-all"
            placeholder="du@beispiel.de"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Passwort</label>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3 text-sm text-white placeholder-slate-700 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.05] transition-all"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/5 border border-red-500/15 rounded-xl px-3 py-2.5">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 shadow-lg shadow-indigo-500/20 mt-1"
        >
          {loading ? "Anmelden…" : "Anmelden"}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-white/[0.05]">
        <p className="text-center text-xs text-slate-600">
          Noch kein Account?{" "}
          <Link href="/register" className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
            Kostenlos registrieren
          </Link>
        </p>
      </div>
    </div>
  );
}
