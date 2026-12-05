import { cn } from "@/lib/utils";

export interface ApiRowProps {
  method: "POST" | "GET" | "SDK" | "PATCH" | "DELETE";
  path: string;
  description: string;
  className?: string;
}

export function ApiRow({ method, path, description, className }: ApiRowProps) {
  const methodBadge = {
    POST: "bg-teal-tint text-teal border border-teal/30",
    GET: "bg-white text-black",
    SDK: "bg-green-tint text-green-text border border-green/30",
    PATCH: "bg-teal-tint text-teal border border-teal/30",
    DELETE: "bg-red-tint text-red-text border border-red/30",
  }[method];

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-white/12 bg-[#08080C] text-left transition-colors hover:border-white/25",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "px-2.5 py-1 rounded-md text-xs font-bold font-mono tracking-wider shrink-0 select-none",
            methodBadge
          )}
        >
          {method}
        </span>
        <code className="text-sm sm:text-base font-semibold text-white font-mono">
          {path}
        </code>
      </div>
      <p className="text-xs sm:text-sm text-gray sm:text-right">
        {description}
      </p>
    </div>
  );
}
