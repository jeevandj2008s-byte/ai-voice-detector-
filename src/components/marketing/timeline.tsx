import { cn } from "@/lib/utils";

export function Timeline({ className }: { className?: string }) {
  return (
    <div className={cn("w-full max-w-3xl mx-auto py-6 select-none", className)}>
      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-gray mb-2.5 px-1 font-mono tabular">
        <span>0s · Connect</span>
        <span>5s</span>
        <span>15s</span>
        <span>~25s · Verdict</span>
      </div>

      <div className="relative h-8 w-full rounded-full bg-white/[0.04] border border-white/12 overflow-hidden flex">
        <div
          className="h-full bg-white/[0.06] flex items-center justify-center text-[10px] sm:text-xs text-gray font-medium px-2 border-r border-white/10"
          style={{ width: "20%" }}
        >
          <span className="truncate">Skip 5s</span>
        </div>

        <div
          className="h-full bg-teal-dark text-black flex items-center justify-center text-[11px] sm:text-xs font-bold px-2"
          style={{ width: "40%" }}
        >
          <span className="truncate">10-second listening window</span>
        </div>

        <div
          className="h-full bg-teal-tint flex items-center justify-center text-[10px] sm:text-xs text-teal font-semibold px-2 border-l border-teal/30"
          style={{ width: "40%" }}
        >
          <span className="truncate">Parallel Analysis (~10s)</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray mt-2.5 px-1">
        <span>Caller picks up</span>
        <span className="font-semibold text-teal">Acoustic Model ∥ Speech-to-Text</span>
        <span>Instant Warning &amp; Alerts</span>
      </div>
    </div>
  );
}
