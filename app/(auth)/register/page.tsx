"use client";
import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import KlarwerkLogo from "@/components/ui/KlarwerkLogo";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") ?? "free";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Registrierung fehlgeschlagen.");
      setLoading(false);
      return;
    }

    await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    router.push("/hub");
  }

  return (
    <div>
      <div className="mb-8">
        <KlarwerkLogo size={34} variant="hub" />
      </div>

      <h1 className="text-2xl font-bold text-white mb-1">Konto erstellen</h1>
      <p className="text-slate-400 text-sm mb-8">
        Paket: <span className="text-indigo-400 capitalize font-medium">{plan}</span> · Kostenlos starten, jederzeit upgraden.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Name</label>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
            placeholder="Dein Name"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">E-Mail</label>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
            placeholder="du@beispiel.de"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Passwort</label>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="w-full h-10 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
            placeholder="Mind. 8 Zeichen"
          />
        </div>

        {error && (
          <p className="text-xs text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Konto wird erstellt…" : "Konto erstellen"}
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 mt-6">
        Bereits registriert?{" "}
        <Link href="/login" className="text-indigo-400 hover:underline">
          Anmelden
        </Link>
      </p>
      <p className="text-center text-[10px] text-slate-600 mt-3">
        Mit der Registrierung akzeptierst du unsere{" "}
        <Link href="/datenschutz" className="hover:text-slate-500">Datenschutzerklärung</Link>.
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}
