import { cn } from "@/lib/utils";

export interface StatCardProps {
  value: string;
  label: string;
  source: string;
  sourceUrl: string;
  variant?: "teal" | "danger";
  className?: string;
}

export function StatCard({
  value,
  label,
  source,
  sourceUrl,
  variant = "teal",
  className,
}: StatCardProps) {
  const isDanger = variant === "danger";

  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-2xl p-6 sm:p-7 border bg-[#07070A] transition-colors",
        isDanger ? "border-red/25 hover:border-red/45" : "border-white/12 hover:border-teal/40",
        className
      )}
    >
      <div>
        <div
          className={cn(
            "text-4xl sm:text-[54px] font-semibold leading-none tabular tracking-tight",
            isDanger ? "text-red-text" : "text-white"
          )}
        >
          {value}
        </div>
        <p className="mt-4 text-sm sm:text-base font-normal text-white/75 leading-relaxed">
          {label}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.08]">
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-xs text-white/45 hover:text-white transition-colors"
        >
          Source: {source} →
        </a>
      </div>
    </div>
  );
}
