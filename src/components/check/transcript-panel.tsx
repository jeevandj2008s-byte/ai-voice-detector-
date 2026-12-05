import { FileText, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TranscriptSegment {
  start: number;
  end: number;
  text: string;
}

export interface TranscriptPanelProps {
  segments?: TranscriptSegment[];
  rawText?: string;
  scamWords?: string[];
  claimLabel?: string | null;
  language?: string;
  className?: string;
}

export function TranscriptPanel({
  segments = [],
  rawText,
  scamWords = [],
  claimLabel,
  language,
  className,
}: TranscriptPanelProps) {
  const renderHighlightedText = (text: string) => {
    if (!scamWords.length) return text;
    const escaped = scamWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) => {
      const isMatch = scamWords.some((w) => w.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return (
          <span
            key={i}
            className="rounded-xs bg-red-tint px-1.5 py-0.5 font-semibold text-red-text border border-red/35"
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const hasContent = (segments && segments.length > 0) || Boolean(rawText);

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border border-white/12 bg-[#08080C] p-5 text-left text-white select-text",
        className
      )}
    >
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-teal shrink-0" />
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">
            Call Transcript
          </h4>
        </div>
        {language && (
          <span className="text-[11px] font-semibold text-gray uppercase bg-white/[0.05] px-2.5 py-0.5 rounded-md border border-white/10">
            {language === "hi" ? "Hindi / Hinglish" : language}
          </span>
        )}
      </div>

      {claimLabel && (
        <div className="mt-3 flex items-center gap-2 p-3 rounded-xl bg-red-tint border border-red/35 text-red-text font-semibold text-sm">
          <UserCheck className="size-5 shrink-0" />
          <span>→ Caller claims to be: <span className="underline">{claimLabel}</span></span>
        </div>
      )}

      <div className="mt-4 space-y-2.5 max-h-64 overflow-y-auto pr-1">
        {!hasContent ? (
          <p className="text-sm italic text-gray py-4 text-center">
            No clear speech detected — acoustic voice model analyzed audio features only.
          </p>
        ) : segments.length > 0 ? (
          segments.map((seg, idx) => (
            <div key={idx} className="flex items-start gap-3 text-sm">
              <span className="font-mono text-xs text-faint tabular pt-0.5 shrink-0 select-none">
                {seg.start.toFixed(1)}s
              </span>
              <p className="leading-relaxed text-white/90">
                {renderHighlightedText(seg.text)}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm leading-relaxed text-white/90">
            {renderHighlightedText(rawText || "")}
          </p>
        )}
      </div>

      {scamWords.length > 0 && (
        <div className="mt-4 pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-1.5 text-xs text-gray">
          <span className="font-semibold text-white">Flagged Keywords:</span>
          {scamWords.map((word, idx) => (
            <span
              key={idx}
              className="rounded-full bg-red-tint px-2.5 py-0.5 text-[11px] font-semibold text-red-text border border-red/30"
            >
              {word}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
