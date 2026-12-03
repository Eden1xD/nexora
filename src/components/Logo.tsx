import { cn } from "@/utils/cn";

/** Monograma: um "N" desenhado como rota entre dois nós — origem e destino. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} fill="none" aria-hidden="true">
      <path d="M8 24.5V7.5L24 24.5V7.5" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="8" cy="24.5" r="2.9" fill="currentColor" />
      <circle cx="24" cy="7.5" r="2.9" fill="#17bfae" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="flex items-baseline gap-2.5 leading-none">
        <span className="font-display text-[1.06rem] font-semibold tracking-[0.2em]">NEXORA</span>
        {!compact && (
          <span className="hidden border-l border-current/25 pl-2.5 font-mono text-[0.62rem] tracking-[0.24em] opacity-70 sm:inline">
            LOGISTICS
          </span>
        )}
      </span>
    </span>
  );
}
