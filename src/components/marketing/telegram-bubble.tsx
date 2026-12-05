import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TelegramButton {
  text: string;
  variant?: "teal" | "navy" | "red" | "green";
  onClick?: () => void;
}

export interface TelegramBubbleProps {
  sender?: string;
  title: string;
  callMeta?: string;
  riskScore?: number;
  claimedIdentity?: string;
  bodyText?: string;
  advice?: string;
  timestamp?: string;
  buttons?: TelegramButton[];
  className?: string;
}

export function TelegramBubble({
  sender = "Truly Bot",
  title,
  callMeta,
  riskScore,
  claimedIdentity,
  bodyText,
  advice,
  timestamp = "Just now",
  buttons = [],
  className,
}: TelegramBubbleProps) {
  const buttonColors = {
    teal: "bg-[#A3E635] hover:bg-[#BEF264] text-black",
    navy: "bg-white/10 hover:bg-white/15 text-white border border-white/15",
    red: "bg-[#EF4444] hover:bg-[#DC2626] text-white",
    green: "bg-[#A3E635] hover:bg-[#BEF264] text-black",
  };

  return (
    <div
      className={cn(
        "w-full max-w-sm rounded-2xl overflow-hidden border border-white/15 bg-[#08080A] text-white select-none",
        className
      )}
    >
      <div className="bg-black border-b border-white/10 px-4 py-3 flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-teal text-black flex items-center justify-center shrink-0">
            <ShieldCheck className="size-5" strokeWidth={2.2} />
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight flex items-center gap-1.5">
              {sender}
              <span className="text-[10px] bg-teal-tint text-teal px-1.5 py-0.5 rounded-xs uppercase font-bold">bot</span>
            </div>
            <div className="text-[11px] text-white/60 leading-tight">Verified Alert System</div>
          </div>
        </div>
      </div>

      <div className="p-3.5 space-y-3">
        <div className="rounded-xl bg-[#0F0F13] p-4 border border-white/10 text-left space-y-2">
          <div className="text-sm font-bold text-white flex items-center justify-between gap-2">
            <span>{title}</span>
            {riskScore !== undefined && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-red-tint text-red-text font-bold shrink-0">
                Risk {riskScore}/100
              </span>
            )}
          </div>

          {callMeta && <div className="text-xs text-white/65">{callMeta}</div>}

          {claimedIdentity && (
            <div className="text-xs font-semibold text-white bg-black p-2 rounded-lg border border-white/10">
              Claimed Identity: <span className="text-teal">{claimedIdentity}</span>
            </div>
          )}

          {bodyText && <div className="text-xs sm:text-sm text-white/90">{bodyText}</div>}

          {advice && (
            <div className="text-xs text-red-text font-medium bg-red-tint p-2.5 rounded-lg border border-red/35">
              {advice}
            </div>
          )}

          <div className="text-[10px] text-white/45 text-right">{timestamp}</div>
        </div>

        {buttons.length > 0 && (
          <div className="space-y-1.5 pt-1">
            {buttons.map((btn, idx) => (
              <button
                key={idx}
                type="button"
                onClick={btn.onClick}
                className={cn(
                  "w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-center cursor-pointer",
                  buttonColors[btn.variant ?? "navy"]
                )}
              >
                {btn.text}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
