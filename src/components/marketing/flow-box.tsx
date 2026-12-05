import { cn } from "@/lib/utils";

export interface FlowBoxProps {
  title: string;
  subtitle?: string;
  variant?: "teal" | "red" | "gray" | "navy" | "green";
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function FlowBox({
  title,
  subtitle,
  variant = "gray",
  icon,
  children,
  className,
}: FlowBoxProps) {
  const variantStyles = {
    teal: "border-teal/40 bg-teal-tint text-white",
    red: "border-red/45 bg-red-tint text-white",
    green: "border-green/45 bg-green-tint text-white",
    navy: "border-white/20 bg-white/[0.06] text-white",
    gray: "border-white/12 bg-[#0A0A0E] text-white",
  }[variant];

  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-[14px] border p-4 sm:p-5 transition-colors text-left",
        variantStyles,
        className
      )}
    >
      <div className="flex items-center gap-2.5">
        {icon && <span className="shrink-0">{icon}</span>}
        <h4 className="text-base sm:text-lg font-semibold leading-snug text-white">
          {title}
        </h4>
      </div>
      {subtitle && (
        <p className="mt-1 text-xs sm:text-sm text-gray leading-relaxed">
          {subtitle}
        </p>
      )}
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}
