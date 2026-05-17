"use client";
import { useState, useRef, useEffect } from "react";

interface CustomSelectProps {
  name: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
}

export default function CustomSelect({ name, options, placeholder = "Bitte wählen…", required }: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Hidden input for form submission */}
      <input type="hidden" name={name} value={selected} required={required} />

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full h-10 rounded-xl border px-3 text-sm text-left flex items-center justify-between transition-all ${
          open
            ? "border-violet-500/50 bg-white/[0.06]"
            : "border-white/[0.1] bg-white/[0.04] hover:border-white/[0.18]"
        } ${selected ? "text-white" : "text-slate-600"}`}
      >
        <span>{selected || placeholder}</span>
        <svg
          className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0d1627] shadow-2xl overflow-hidden">
          {!required && (
            <button
              type="button"
              onClick={() => { setSelected(""); setOpen(false); }}
              className={`w-full text-left px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.05] ${
                selected === "" ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Keine Angabe
            </button>
          )}
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => { setSelected(opt); setOpen(false); }}
              className={`w-full text-left px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.05] flex items-center justify-between ${
                selected === opt ? "text-white font-medium" : "text-slate-300"
              }`}
            >
              {opt}
              {selected === opt && (
                <svg className="w-3.5 h-3.5 text-violet-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
