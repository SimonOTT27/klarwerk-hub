"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/hub/admin",          label: "Übersicht",  exact: true },
  { href: "/hub/admin/anfragen", label: "Anfragen",   exact: false },
  { href: "/hub/admin/nutzer",   label: "Nutzer",     exact: false },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 mb-8 border-b border-white/[0.06] -mx-6 px-6">
      {NAV.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-all -mb-px ${
              active
                ? "text-white border-violet-500"
                : "text-slate-500 border-transparent hover:text-white hover:border-violet-500/30"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
