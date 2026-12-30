"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experiences, leadership } from "@/data/portfolio-data";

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
          ["text-[clamp(2.1rem,4.4vw,4rem)]", "text-[clamp(2.2rem,5vw,4.6rem)]", "text-[clamp(2.1rem,6vw,5.6rem)]", "text-[clamp(2rem,7vw,7rem)] text-cobalt"][index]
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
          One company, four titles. The job kept getting bigger, so the type does too.
        </h2>
        <ol>
          {roles.map((r, i) => (
            <Role key={r.duration} role={r} index={i} />
          ))}
        </ol>
        <div className="mt-6 rounded-[2rem] bg-leaf p-7 md:p-12">
          <h3 className="display text-[clamp(2.2rem,5vw,4.5rem)]">How I lead</h3>
          <ul className="mt-9 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((l, i) => (
              <motion.li
                key={l.title}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 120, damping: 16, delay: (i % 3) * 0.08 }}
                className="border-t-2 border-bark pt-4"
              >
                <h4 className="text-2xl leading-tight font-semibold">{l.title}</h4>
                <p className="mt-2 max-w-[42ch] text-lg">{l.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
