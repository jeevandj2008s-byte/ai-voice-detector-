import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function CtaBand({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-black py-28 sm:py-36 text-white select-none border-t border-white/[0.08]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cta-wave-dark.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75 animate-wave-drift"
        />
        <Image
          src="/images/cta-wave-dark.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35 mix-blend-screen animate-wave-counter"
        />
        <div className="absolute inset-x-[-20%] top-1/2 -translate-y-1/2 h-56 bg-[radial-gradient(ellipse_at_center,rgba(163,230,53,0.22)_0%,transparent_65%)] blur-2xl animate-wave-glow" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black"
        aria-hidden="true"
      />

      <div className="relative z-10 container-vaanix flex flex-col items-center text-center max-w-2xl mx-auto">
        <div className="mb-7 flex size-14 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-black">
          <Image
            src="/images/truly-logo.jpg"
            alt="Truly"
            width={56}
            height={56}
            className="h-full w-full object-cover scale-125"
          />
        </div>

        <h2 className="text-4xl sm:text-6xl font-normal tracking-tight text-white leading-[1.06]">
          <span className="font-editorial text-[1.08em]">Protect Your Family</span>
        </h2>

        <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-lg">
          Step inside Truly — real-time acoustic call verification and out-of-band family alerts built before the money moves.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/try"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-[#A3E635] px-7 text-sm font-bold text-black hover:bg-[#BEF264] transition-colors"
          >
            Try a Live Check
          </Link>
          <Link
            href="/app"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-black/60 px-7 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/[0.12] transition-colors"
          >
            Open App Console
          </Link>
        </div>
      </div>
    </section>
  );
}
