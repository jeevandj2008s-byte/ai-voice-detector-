import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold leading-5",
  {
    variants: {
      variant: {
        default: "bg-white/[0.06] border-white/15 text-white/80",
        teal: "bg-teal-tint border-teal/35 text-teal",
        outline: "bg-transparent border-border text-white",
        critical: "bg-red-tint border-red/40 text-red-text",
        danger: "bg-red-tint border-red/40 text-red-text",
        warning: "bg-red-tint border-red/40 text-red-text",
        positive: "bg-green-tint border-green/40 text-green-text",
        success: "bg-green-tint border-green/40 text-green-text",
        navy: "bg-white border-transparent text-black",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };
