import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoModeBadge({ className }: { className?: string }) {
  return (
    <div
      role="status"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-red-tint border border-red/40 px-3.5 py-1 text-xs font-bold text-red-text select-none",
        className
      )}
    >
      <AlertCircle className="size-3.5 text-red shrink-0" />
      <span>Demo mode – uncertain / stubbed result</span>
    </div>
  );
}
