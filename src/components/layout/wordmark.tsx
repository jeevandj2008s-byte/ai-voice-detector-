import Image from "next/image";
import { cn } from "@/lib/utils";

export function Wordmark({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const imgSize = size === "lg" ? 36 : size === "sm" ? 26 : 32;
  const boxClass = size === "lg" ? "size-9" : size === "sm" ? "size-6.5" : "size-8";
  const textSize = size === "lg" ? "text-xl" : size === "sm" ? "text-base" : "text-lg";

  return (
    <div className={cn("inline-flex items-center gap-2 font-semibold tracking-tight select-none", className)}>
      <div className={cn(boxClass, "relative overflow-hidden rounded-full bg-black shrink-0")}>
        <Image
          src="/images/truly-logo.jpg"
          alt="Truly logo"
          width={imgSize}
          height={imgSize}
          className="h-full w-full object-cover scale-125"
        />
      </div>
      <span className={cn(textSize, "tracking-[-0.02em] text-white font-bold")}>
        Truly<span className="text-teal">.</span>
      </span>
    </div>
  );
}
