"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const FOOTER_LINKS = [
  {
    title: "Produkte",
    links: [
      { label: "Veyra Scout", href: "/products/veyra-scout" },
      { label: "Velora One", href: "/products/velora-one" },
      { label: "Klarwerk CRM", href: "/products/klarwerk-crm" },
      { label: "Preise", href: "/pricing" },
    ],
  },
  {
    title: "Unternehmen",
    links: [
      { label: "Über uns", href: "/#about" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Cookie-Einstellungen", href: "/cookie-einstellungen" },
    ],
  },
  {
    title: "Konto",
    links: [
      { label: "Anmelden", href: "/login" },
      { label: "Registrieren", href: "/register" },
      { label: "Klarwerk Hub", href: "/hub" },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/hub") || pathname === "/login" || pathname === "/register") return null;

  return (
    <footer className="border-t border-white/[0.06] bg-[#050c18] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">K</span>
              </div>
              <span className="font-semibold text-white text-sm">
                Klarwerk <span className="text-indigo-400">Digital</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Digitale Business-Tools für Analyse, CRM und ERP — klar, effizient, skalierbar.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Klarwerk Digital — alle Rechte vorbehalten
          </p>
          <p className="text-xs text-slate-600">
            Entwickelt in Deutschland 🇩🇪
          </p>
        </div>
      </div>
    </footer>
  );
}
