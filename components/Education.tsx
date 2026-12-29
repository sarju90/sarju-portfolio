"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { education } from "@/data/portfolio-data";

const groups = [
  {
    title: "AI learning path",
    note: "What I'm studying now and next: agents, RAG, MCP and the Python behind them.",
    rows: education.learning,
  },
  {
    title: "Completed",
    note: "Courses and guides I have finished.",
    rows: education.professional,
  },
];

export default function Education() {
  const [degree] = education.academic;

  return (
    <section id="education" className="gutter bg-petal py-24 md:py-36">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="display text-[clamp(2.6rem,8vw,7.5rem)]">Where I learned it</h2>

        <motion.article
          initial={{ y: 80, rotate: -2 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }}
          className="mt-14 grid items-center gap-x-14 gap-y-7 rounded-[2rem] bg-cobalt p-7 text-white md:grid-cols-[auto_1fr] md:p-11"
        >
          <div>
            <p className="display text-[clamp(4.5rem,11vw,9.5rem)] text-leaf">{degree.cgpi}</p>
            <p className="font-medium">CGPI out of 10</p>
          </div>
          <div>
            <h3 className="text-3xl leading-tight font-semibold">{degree.degree}</h3>
            <p className="mt-1">{degree.institution}, {degree.location}. {degree.duration}</p>
            <p className="mt-4 max-w-[54ch] text-lg">{degree.description}</p>
          </div>
        </motion.article>

        {groups.map((g) => (
          <div key={g.title} className="mt-20 grid gap-x-12 gap-y-6 md:mt-28 lg:grid-cols-[1fr_2.4fr]">
            <div>
              <h3 className="display text-4xl md:text-5xl">{g.title}</h3>
              <p className="mt-3 max-w-[32ch]">{g.note}</p>
            </div>
            <div className="border-b-2 border-bark">
              {g.rows.map((r) => (
                <details key={r.title} className="group border-t-2 border-bark">
                  <summary className="grid grid-cols-[1fr_auto] items-center gap-x-5 py-5 transition-[padding,background-color] duration-300 hover:bg-white hover:px-5 group-open:px-5 md:grid-cols-[1fr_9rem_auto]">
                    <span>
                      <span className="block text-xl leading-snug font-semibold md:text-2xl">{r.title}</span>
                      <span>{r.provider}</span>
                    </span>
                    <span className="max-md:col-start-1 max-md:row-start-2 md:text-right">{r.year}</span>
                    <Plus className="plus transition-transform duration-300" size={26} aria-hidden />
                  </summary>
                  <div className="max-w-[68ch] px-5 pb-7">
                    <p>{r.description}</p>
                    <p className="mt-3 font-semibold">{r.skills?.join(", ")}</p>
                    {r.credentialUrl && (
                      <a
                        href={r.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 hover:text-cobalt"
                      >
                        Open link <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
