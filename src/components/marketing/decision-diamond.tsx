import { cn } from "@/lib/utils";

export function DecisionDiamond({
  label = "AI voice?",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative flex items-center justify-center py-6 select-none", className)}>
      <div className="relative flex items-center justify-center size-28 sm:size-32">
        <div
          className="absolute inset-2 border-2 border-white/30 bg-[#0C0C12] rotate-45 rounded-lg"
          aria-hidden="true"
        />
        <span className="relative z-10 text-center font-semibold text-white text-sm sm:text-base px-2">
          {label}
        </span>
      </div>
    </div>
  );
}
