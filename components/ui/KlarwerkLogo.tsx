interface KlarwerkLogoProps {
  size?: number;
  variant?: "hub" | "digital" | "icon";
  textClassName?: string;
}

export default function KlarwerkLogo({ size = 32, variant = "hub", textClassName = "text-sm font-semibold" }: KlarwerkLogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kw-g" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4f46e5" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        {/* Background */}
        <rect width="40" height="40" rx="9" fill="url(#kw-g)" />
        {/* K mark: vertical bar + two arms */}
        <path d="M13 10V30" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M13 20L23 10" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M13 20L23 30" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
        {/* Small dot accent top-right */}
        <circle cx="30" cy="10" r="3" fill="white" fillOpacity="0.35" />
      </svg>

      {variant !== "icon" && (
        <span className={`text-white tracking-tight ${textClassName}`}>
          Klarwerk{" "}
          <span className={variant === "digital" ? "text-indigo-400" : "text-violet-400"}>
            {variant === "digital" ? "Digital" : "Hub"}
          </span>
        </span>
      )}
    </div>
  );
}
