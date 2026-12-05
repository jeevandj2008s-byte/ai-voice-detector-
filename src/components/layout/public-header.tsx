"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ShieldCheck } from "lucide-react";
import { Wordmark } from "@/components/layout/wordmark";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/try", label: "Try a check" },
  { href: "/radar", label: "Scam Radar" },
  { href: "/developers", label: "Developers" },
  { href: "/privacy", label: "Privacy" },
];

export function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-black/70 backdrop-blur-xl select-none">
      <div className="container-vaanix flex h-18 items-center justify-between gap-4">
        {/* Left: Concentric emblem + wordmark */}
        <Link href="/" className="flex items-center focus-visible:outline-none">
          <Wordmark size="md" />
        </Link>

        {/* Center: Clean minimal navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors duration-150",
                  active ? "text-white" : "text-white/65 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Minimal glass circle + action pills matching Mindloop bar */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/radar"
            aria-label="Search Scam Radar"
            title="Search Scam Radar"
            className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/[0.12] hover:text-white transition-colors duration-150"
          >
            <Search className="size-4" />
          </Link>

          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-full border border-white/18 bg-white/[0.04] px-4 text-xs font-semibold text-white hover:bg-white/[0.12] transition-colors duration-150"
          >
            Sign in
          </Link>

          <Link
            href="/app"
            className="inline-flex h-9 items-center justify-center rounded-full border border-teal/40 bg-teal-tint px-4 text-xs font-semibold text-teal hover:bg-teal/20 transition-colors duration-150"
          >
            Open App
          </Link>

          <Link
            href="/try"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-black hover:bg-white/90 transition-colors duration-150"
          >
            <ShieldCheck className="size-3.5" />
            Check Call
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white hover:bg-white/10 focus-visible:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-black/95 backdrop-blur-xl px-6 py-6 space-y-5">
          <nav className="flex flex-col space-y-3 text-base font-medium">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-sm font-semibold text-white"
            >
              Sign in with Google
            </Link>
            <Link
              href="/app"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center justify-center rounded-full border border-teal/40 bg-teal-tint text-sm font-semibold text-teal"
            >
              Open App
            </Link>
            <Link
              href="/try"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-black"
            >
              <ShieldCheck className="size-4" />
              Check Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
