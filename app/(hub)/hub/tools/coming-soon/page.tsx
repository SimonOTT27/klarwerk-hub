import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-3xl mb-6">
        🔧
      </div>
      <h1 className="text-2xl font-bold text-white mb-3">In Entwicklung</h1>
      <p className="text-slate-400 text-sm max-w-sm leading-relaxed mb-8">
        Dieses Tool befindet sich in der Entwicklung und wird bald verfügbar sein.
        Du wirst benachrichtigt, sobald es freigeschaltet ist.
      </p>
      <Link
        href="/hub"
        className="inline-flex items-center gap-2 h-9 px-5 rounded-xl border border-white/[0.1] text-slate-300 text-sm hover:text-white hover:border-white/[0.18] transition-all"
      >
        ← Zurück zum Hub
      </Link>
    </div>
  );
}
