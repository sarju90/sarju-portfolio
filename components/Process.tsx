"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { aiProcess } from "@/data/portfolio-data";

function Step({ step }: { step: (typeof aiProcess)[number] }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.45"] });
  const fontStretch = useTransform(scrollYProgress, (p) => `${reduced ? 120 : 50 + p * 70}%`);
  const fill = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);

  return (
    <li ref={ref} className="relative pt-7 pb-12 md:pb-16">
      <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-bark/20" />
      <motion.span aria-hidden style={{ scaleX: fill }} className="absolute inset-x-0 top-0 h-1.5 origin-left bg-cobalt" />
      <motion.h3 style={{ fontStretch }} className="font-display text-[clamp(1.9rem,4.2vw,3.75rem)] leading-none font-[850] tracking-tight">
        {step.title}
      </motion.h3>
      <p className="mt-4 max-w-[58ch] text-lg md:text-xl">{step.text}</p>
    </li>
  );
}

export default function Process() {
  return (
    <section id="process" className="gutter bg-white py-24 md:py-36">
      <div className="mx-auto grid max-w-[1320px] gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="display text-[clamp(2.6rem,5.4vw,5.25rem)]">How I ship with AI</h2>
          <p className="mt-6 max-w-[38ch] text-lg md:text-xl">
            AI writes a lot of code quickly. My job is to make sure it is the right code, and that it holds up in production.
          </p>
        </div>
        <ol>
          {aiProcess.map((s) => <Step key={s.title} step={s} />)}
        </ol>
      </div>
    </section>
  );
}
