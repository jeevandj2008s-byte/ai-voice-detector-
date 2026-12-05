"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroRadarBar() {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.trim();
    if (cleaned) {
      router.push(`/radar?number=${encodeURIComponent(cleaned)}`);
    } else {
      router.push("/try");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-xl items-center rounded-full border border-white/18 bg-black/60 p-1.5 pl-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] focus-within:border-white/40 transition-colors"
    >
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Check caller number (+91...)"
        aria-label="Enter suspicious caller number"
        className="w-full bg-transparent text-sm sm:text-[15px] text-white placeholder:text-white/45 focus:outline-none pr-3 font-normal"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-white px-5 sm:px-6 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-black hover:bg-white/90 active:scale-[0.98] transition-[transform,background-color] duration-150 cursor-pointer"
      >
        {phone.trim() ? "Check Radar" : "Try Check"}
      </button>
    </form>
  );
}
