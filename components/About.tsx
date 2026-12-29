"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { education, personalInfo } from "@/data/portfolio-data";
import { Glasses } from "./glasses";

const [lead, ...rest] = personalInfo.bio.split("\n\n");

const { props: photo } = getImageProps({
  src: "/profile.jpg",
  alt: "",
  width: 1358,
  height: 902,
  quality: 75,
});

/** One word that lights up as the paragraph scrolls past. */
function Word({ text, progress, at }: { text: string; progress: MotionValue<number>; at: [number, number] }) {
  const opacity = useTransform(progress, at, [0.35, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

function useRajkotTime() {
  const [time, setTime] = useState<string[]>([]);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(format.format(new Date()).split(/\s/));
    const first = setTimeout(tick);
    const id = setInterval(tick, 10_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return time;
}

export default function About() {
  const text = useRef<HTMLParagraphElement>(null);
  const specs = useRef<HTMLDivElement>(null);
  const read = useScroll({ target: text, offset: ["start 0.85", "end 0.5"] }).scrollYProgress;
  const pass = useScroll({ target: specs, offset: ["start end", "end start"] }).scrollYProgress;
  const rotate = useTransform(pass, [0, 0.45, 1], [-9, 0, 5]);
  const panX = useTransform(pass, [0, 1], [-14, 14]);
  const [clock, period] = useRajkotTime();
  const words = lead.split(" ");

  const facts = [
    { value: personalInfo.experience.replace(" years", ""), label: "years building for the web" },
    { value: education.academic[0].cgpi!, label: "CGPI, B.Tech in Information Technology" },
    { value: "AI", label: "agents and LLM features, built into web, mobile and Python products" },
  ];

  return (
    <section id="about" className="gutter bg-cobalt pt-24 pb-28 text-white md:pt-32 md:pb-40">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="sr-only">About me</h2>
        <p ref={text} className="text-[clamp(1.75rem,4.3vw,4rem)] leading-[1.12] font-medium tracking-tight">
          {words.map((w, i) => (
            <Word key={i} text={w} progress={read} at={[i / words.length, (i + 4) / words.length]} />
          ))}
        </p>

        <motion.div ref={specs} style={{ rotate }} className="my-16 md:my-24">
          <Glasses
            id="about"
            color="#2a1610"
            edge="#8c5a48"
            className="w-full"
            label={`Portrait of ${personalInfo.name} inside the left lens of a pair of glasses, and the current time in Rajkot inside the right`}
            left={
              <motion.image
                href={photo.src}
                x={-118}
                y={-32}
                width={440}
                height={292}
                preserveAspectRatio="xMidYMid slice"
                style={{ x: panX }}
              />
            }
            right={
              <>
                <rect x="320" y="20" width="250" height="180" fill="#d3e24b" />
                <g fill="#2a1610" textAnchor="middle">
                  <text x="443" y="122" fontSize="54" fontWeight="850" style={{ fontFamily: "var(--font-display)" }}>
                    {clock ?? "IST"}
                  </text>
                  <text x="443" y="148" fontSize="14" fontWeight="600">
                    {period ? `${period} for me in Rajkot` : "Rajkot, India"}
                  </text>
                </g>
              </>
            }
          />
        </motion.div>

        <div className="grid gap-x-16 gap-y-8 text-lg md:grid-cols-2 md:text-xl">
          {rest.map((p) => (
            <p key={p.slice(0, 20)} className="max-w-[60ch]">{p}</p>
          ))}
        </div>

        <dl className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 120, damping: 16, delay: i * 0.08 }}
              className="flex flex-col-reverse justify-end gap-3"
            >
              <dt className="max-w-[26ch]">{f.label}</dt>
              <dd className="display text-[clamp(3.5rem,8vw,7rem)] text-leaf">{f.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
