import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Individuelle Anfrage — Klarwerk Digital" };

export default function AnfragePage() {
  return (
    <div className="pt-28 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">Individuelles Projekt</p>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Dein System.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              Genau nach deinen Vorstellungen.
            </span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
            Du brauchst etwas Spezielles — ein CRM das zu deinem Workflow passt, ein Kundenportal,
            eine interne App oder ein komplettes ERP? Beschreib uns deine Anforderungen, wir melden
            uns innerhalb von 24 Stunden.
          </p>
        </div>

        {/* What we build */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {[
            { icon: "👥", label: "CRM-Systeme" },
            { icon: "🏗️", label: "ERP / ERP-Module" },
            { icon: "🌐", label: "Kundenportale" },
            { icon: "⚙️", label: "Interne Tools" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-white/[0.07] bg-[#0d1627] p-3 text-center">
              <div className="text-xl mb-1">{item.icon}</div>
              <p className="text-xs text-slate-400 font-medium">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6 sm:p-8">
          <InquiryForm />
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          Wir antworten innerhalb von 24 Stunden · Unverbindlich & kostenlos
        </p>
      </div>
    </div>
  );
}
