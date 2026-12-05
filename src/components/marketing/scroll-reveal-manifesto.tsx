"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";

function RevealWord({
  word,
  progress,
  range,
  reducedMotion,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean | null;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  if (reducedMotion) {
    return <span className="inline-block mr-[0.26em] text-white">{word}</span>;
  }

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block mr-[0.26em] text-white will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

export function ScrollRevealManifesto({
  statement,
  subtext,
}: {
  statement: string;
  subtext: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.42"],
  });

  const words = statement.split(" ");

  return (
    <div ref={containerRef} className="max-w-4xl mx-auto text-left space-y-8">
      <p className="text-2xl sm:text-4xl lg:text-[42px] font-medium leading-[1.22] tracking-[-0.02em]">
        {words.map((word, idx) => {
          const start = idx / words.length;
          const end = Math.min(1, start + 1.8 / words.length);
          return (
            <RevealWord
              key={`${idx}-${word}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
              reducedMotion={reducedMotion}
            />
          );
        })}
      </p>

      <p className="text-base sm:text-xl text-white/45 leading-relaxed max-w-3xl font-normal">
        {subtext}
      </p>
    </div>
  );
}
