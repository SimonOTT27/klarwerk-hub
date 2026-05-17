import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "default" | "lg";
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "default",
  loading,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:opacity-90": variant === "primary",
          "border border-white/[0.1] text-slate-300 hover:border-white/20 hover:text-white": variant === "outline",
          "text-slate-400 hover:text-white": variant === "ghost",
        },
        {
          "h-8 px-3 text-xs": size === "sm",
          "h-10 px-5 text-sm": size === "default",
          "h-12 px-7 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : null}
      {children}
    </button>
  );
}
