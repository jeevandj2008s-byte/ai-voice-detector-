import { Send, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FamilyMemberItem {
  id?: string;
  name: string;
  relationship: string;
  isJoined?: boolean;
}

export function FamilyDiagram({
  members = [],
  className,
}: {
  members?: FamilyMemberItem[];
  className?: string;
}) {
  const displayMembers: FamilyMemberItem[] = members.length
    ? members
    : [
        { name: "Rahul", relationship: "Son", isJoined: true },
        { name: "Ananya", relationship: "Daughter", isJoined: true },
        { name: "Vikram", relationship: "Father", isJoined: false },
        { name: "Pooja", relationship: "Mother", isJoined: true },
      ];

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center p-6 sm:p-10 select-none overflow-hidden",
        className
      )}
    >
      <div className="relative size-72 sm:size-88 flex items-center justify-center">
        <div className="absolute inset-8 rounded-full border-2 border-dashed border-white/15" />

        <div className="relative z-10 flex flex-col items-center justify-center size-24 sm:size-28 rounded-full bg-teal text-black shadow-lg border-4 border-black">
          <Shield className="size-6 mb-0.5 text-black" strokeWidth={2.5} />
          <span className="text-xs sm:text-sm font-bold tracking-wider">YOU</span>
          <span className="text-[10px] font-semibold text-black/80">Protected</span>
        </div>

        {displayMembers.map((member, idx) => {
          const total = displayMembers.length;
          const angle = (idx * (360 / total) - 90) * (Math.PI / 180);
          const r = 115;
          const x = Math.round(r * Math.cos(angle));
          const y = Math.round(r * Math.sin(angle));

          return (
            <div
              key={member.id ?? idx}
              className="absolute z-20 flex flex-col items-center"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              <div
                className={cn(
                  "relative flex flex-col items-center justify-center size-20 sm:size-22 rounded-full bg-black shadow-md transition-colors",
                  member.isJoined
                    ? "border-2 border-teal text-white"
                    : "border-2 border-white/20 text-gray"
                )}
              >
                <span className="text-xs sm:text-sm font-bold truncate max-w-[70px]">
                  {member.name}
                </span>
                <span className="text-[10px] font-medium text-gray truncate max-w-[70px]">
                  {member.relationship}
                </span>

                {member.isJoined && (
                  <div
                    className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-teal text-black shadow-xs"
                    title="Telegram Connected"
                  >
                    <Send className="size-3.5 fill-current" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-6 text-xs text-gray font-medium">
        <div className="flex items-center gap-2">
          <div className="size-3 rounded-full bg-teal" />
          <span>Connected via Telegram</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="size-3 rounded-full bg-white/25" />
          <span>Pending Invite</span>
        </div>
      </div>
    </div>
  );
}
