import { scoreToBand, RISK_BAND_LABEL, type RiskBand } from "@/lib/risk";
import { cn } from "@/lib/utils";

export function RiskMeter({
  score,
  size = "md",
  className,
}: {
  score: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const band: RiskBand = scoreToBand(score);
  const clampedScore = Math.min(100, Math.max(0, Math.round(score)));

  const dimensions = size === "lg" ? 180 : size === "sm" ? 100 : 140;
  const strokeWidth = size === "lg" ? 14 : size === "sm" ? 8 : 10;
  const radius = (dimensions - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  const bandColors: Record<RiskBand, { stroke: string; text: string }> = {
    critical: { stroke: "#EF4444", text: "text-red-text font-bold" },
    high: { stroke: "#EF4444", text: "text-red-text font-semibold" },
    elevated: { stroke: "#EF4444", text: "text-red-text font-semibold" },
    low: { stroke: "#A3E635", text: "text-green-text font-semibold" },
  };

  const currentColors = bandColors[band];

  return (
    <div className={cn("flex flex-col items-center justify-center text-center select-none", className)}>
      <div className="relative flex items-center justify-center" style={{ width: dimensions, height: dimensions }}>
        <svg width={dimensions} height={dimensions} className="rotate-[-90deg] transform">
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            stroke={currentColors.stroke}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="flex items-baseline">
            <span
              className={cn(
                "tabular font-bold leading-none tracking-tight text-white",
                size === "lg" ? "text-5xl" : size === "sm" ? "text-2xl" : "text-4xl"
              )}
            >
              {clampedScore}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-gray ml-0.5">/100</span>
          </div>
          <span
            className={cn(
              "mt-1 uppercase tracking-wider text-[11px] sm:text-xs font-bold",
              currentColors.text
            )}
          >
            {RISK_BAND_LABEL[band]} Risk
          </span>
        </div>
      </div>
    </div>
  );
}
