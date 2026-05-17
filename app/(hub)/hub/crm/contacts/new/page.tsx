import ContactForm from "@/components/crm/ContactForm";
import Link from "next/link";

export default function NewContactPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link href="/hub/crm/contacts" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
          ← Kontakte
        </Link>
        <h1 className="text-xl font-bold text-white mt-2">Neuer Kontakt</h1>
      </div>
      <div className="rounded-2xl border border-white/[0.07] bg-[#0d1627] p-6">
        <ContactForm />
      </div>
    </div>
  );
}
