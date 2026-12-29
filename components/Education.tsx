"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { education } from "@/data/portfolio-data";

type Row = { title: string; from: string; when: string; description: string; tags: string[]; url?: string };

const groups: { title: string; note: string; rows: Row[] }[] = [
  {
    title: "Courses and events",
    note: "Certifications, workshops and industry training.",
    rows: education.professional.map((p) => ({
      title: p.title, from: p.provider, when: p.year, description: p.description, tags: p.skills, url: p.credentialUrl,
    })),
  },
  {
    title: "Still learning",
    note: "What I watch and read when nobody is assigning it.",
    rows: education.lifelong.map((l) => ({
      title: l.title, from: l.source, when: l.status === "completed" ? "Completed" : "In progress",
      description: l.description, tags: l.topics, url: l.url,
    })),
  },
];

export default function Education() {
  const [degree, school] = education.academic;

  return (
    <section id="education" className="gutter bg-petal py-24 md:py-36">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="display text-[clamp(2.6rem,8vw,7.5rem)]">Where I learned it</h2>

        <div className="mt-14 grid gap-6 md:grid-cols-[1.7fr_1fr]">
          <motion.article
            initial={{ y: 80, rotate: -3 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 14 }}
            className="rounded-[2rem] bg-cobalt p-7 text-white md:p-11"
          >
            <p className="display text-[clamp(5rem,15vw,13rem)] text-leaf" style={{ fontStretch: "130%" }}>{degree.cgpi}</p>
            <p className="font-medium">CGPI out of 10, graduated with distinction</p>
            <h3 className="mt-9 text-3xl leading-tight font-semibold">{degree.degree}</h3>
            <p className="mt-1">{degree.institution}, {degree.location}. {degree.duration}</p>
            <p className="mt-5 max-w-[62ch]">{degree.description}</p>
            <p className="mt-5 max-w-[62ch]"><strong>Studied</strong> {degree.subjects.join(", ")}.</p>
            <ul className="mt-5 max-w-[62ch] list-disc space-y-1 pl-5">
              {degree.achievements.slice(1).map((a) => <li key={a}>{a}</li>)}
            </ul>
          </motion.article>
          <motion.article
            initial={{ y: 120, rotate: 5 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.08 }}
            className="flex flex-col rounded-[2rem] bg-leaf p-7 md:p-9"
          >
            <h3 className="text-3xl leading-tight font-semibold">{school.degree}</h3>
            <p className="mt-2">{school.institution}, {school.location}. {school.duration}</p>
            <p className="mt-5">{school.description}</p>
            <p className="mt-5"><strong>Studied</strong> {school.subjects.join(", ")}.</p>
            <ul className="mt-auto list-disc space-y-1 pt-8 pl-5">
              {school.achievements.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </motion.article>
        </div>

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
                      <span>{r.from}</span>
                    </span>
                    <span className="max-md:col-start-1 max-md:row-start-2 md:text-right">{r.when}</span>
                    <Plus className="plus transition-transform duration-300" size={26} aria-hidden />
                  </summary>
                  <div className="max-w-[68ch] px-5 pb-7">
                    <p>{r.description}</p>
                    <p className="mt-3 font-semibold">{r.tags.join(", ")}</p>
                    {r.url && (
                      <a
                        href={r.url}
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
