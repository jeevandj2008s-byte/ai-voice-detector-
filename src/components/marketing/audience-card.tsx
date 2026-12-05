import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AudienceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function AudienceCard({
  icon: Icon,
  title,
  description,
  className,
}: AudienceCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start rounded-2xl border border-white/12 bg-[#08080C] p-6 sm:p-7 text-left transition-colors hover:border-white/25",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-teal shrink-0 mb-5">
        <Icon className="size-6" strokeWidth={1.8} />
      </div>
      <h3 className="text-lg font-semibold text-white leading-snug">
        {title}
      </h3>
      <p className="mt-2.5 text-sm sm:text-base text-gray leading-relaxed">
        {description}
      </p>
    </div>
  );
}
