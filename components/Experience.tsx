"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/data/portfolio-data";

const roles = experiences.filter((e) => e.type === "work").reverse();

/** Titles start condensed and stretch as they arrive; each promotion ends up wider than the last. */
function Role({ role, index }: { role: (typeof roles)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.35"] });
  const widest = 70 + (index / (roles.length - 1)) * 80;
  const width = useTransform(scrollYProgress, [0, 1], [50, widest]);
  const fontStretch = useTransform(width, (v) => `${reduced ? widest : v}%`);

  return (
    <li ref={ref} className="border-t-2 border-bark py-10 md:py-16">
      <motion.h3
        style={{ fontStretch }}
        className={`font-display leading-[0.95] font-[850] tracking-tight ${
          ["text-[clamp(2.2rem,5vw,4.5rem)]", "text-[clamp(2.3rem,6vw,5.6rem)]", "text-[clamp(2rem,7vw,7rem)] text-cobalt"][index]
        }`}
      >
        {role.title}
      </motion.h3>
      <div className="mt-7 grid gap-x-12 gap-y-5 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xl font-semibold">{role.duration}</p>
          <p>{role.company}, {role.location}</p>
        </div>
        <div>
          <p className="max-w-[65ch] text-lg">{role.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {role.skills.map((s) => (
              <li key={s} className="rounded-full border-2 border-bark px-3.5 py-1 text-[15px] font-medium">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="gutter bg-white py-24 md:py-36">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="mb-14 max-w-[24ch] text-[clamp(1.75rem,3.6vw,3.25rem)] leading-tight font-medium tracking-tight md:mb-20">
          One company, three titles. The job kept getting bigger, so the type does too.
        </h2>
        <ol>
          {roles.map((r, i) => (
            <Role key={r.duration} role={r} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
