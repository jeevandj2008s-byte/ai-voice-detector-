import { cn } from "@/lib/utils";

export function Pill({
  children,
  label,
  className,
}: {
  children?: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 select-none",
        className
      )}
    >
      {label || children}
    </span>
  );
}
