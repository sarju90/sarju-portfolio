"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { offers, personalInfo } from "@/data/portfolio-data";

const LOOKS = [
  { card: "bg-cobalt text-white", tick: "bg-leaf text-bark", button: "bg-leaf text-bark hover:bg-white" },
  { card: "bg-bark text-white", tick: "bg-petal text-bark", button: "bg-petal text-bark hover:bg-white" },
];

export default function Hire() {
  return (
    <section id="hire" className="gutter overflow-hidden bg-sky py-24 md:py-36">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="display text-[clamp(2.6rem,8vw,7.5rem)]">Two ways to work with me</h2>
        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {offers.map((o, i) => (
            <motion.article
              key={o.who}
              initial={{ y: 90, rotate: i ? 3 : -3 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 90, damping: 14, delay: i * 0.08 }}
              className={`flex flex-col rounded-[2rem] p-7 md:p-10 ${LOOKS[i].card}`}
            >
              <p className="text-lg font-semibold">{o.who}</p>
              <h3 className="display mt-3 text-[clamp(2rem,4vw,3.6rem)]">{o.title}</h3>
              <p className="mt-5 max-w-[44ch] text-lg md:text-xl">{o.text}</p>
              <ul className="mt-7 mb-9 space-y-3.5">
                {o.points.map((p) => (
                  <li key={p} className="flex gap-3.5 text-lg">
                    <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${LOOKS[i].tick}`}>
                      <Check size={15} strokeWidth={3} aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(o.subject)}`}
                className={`btn mt-auto self-start transition-colors ${LOOKS[i].button}`}
              >
                {o.action} <ArrowUpRight size={18} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
