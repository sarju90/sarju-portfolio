"use client";

import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock, Plus, X } from "lucide-react";
import { projects } from "@/data/portfolio-data";
import type { Project } from "@/types";
import { ProjectScene } from "./scenes";

const GROUNDS = [
  "bg-leaf text-bark",
  "bg-white text-bark",
  "bg-petal text-bark",
  "bg-sky text-bark",
  "bg-white text-bark",
  "bg-cobalt text-white",
  "bg-leaf text-bark",
  "bg-petal text-bark",
  "bg-ember text-bark",
];

function Picture({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return <ProjectScene category={project.category} />;
  return (
    <Image
      src={project.image}
      alt={`Home page of ${project.title}`}
      fill
      sizes={sizes}
      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
    />
  );
}

function Details({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!project) return;
    const dialog = ref.current!;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="project-title"
      data-lenis-prevent
      className="mx-auto mt-auto mb-0 max-h-[92dvh] w-full max-w-[1100px] overflow-y-auto overscroll-contain rounded-t-[2rem] bg-white text-bark"
    >
      {project && (
        <>
          <div className="sticky top-4 z-10 flex h-0 justify-end pr-4">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-bark text-white transition-transform hover:rotate-90"
            >
              <X size={22} />
            </button>
          </div>
          <div className="grid md:grid-cols-[1.1fr_1fr]">
            <div className="p-6 pt-16 md:p-12">
              <p className="font-semibold text-cobalt">{project.category}</p>
              <h3 id="project-title" className="display mt-3 text-[clamp(2rem,4.4vw,3.5rem)]">{project.title}</h3>
              <p className="mt-6 text-lg">{project.longDescription}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <li key={t} className="rounded-full border-2 border-bark px-3.5 py-1 text-[15px] font-medium">{t}</li>
                ))}
              </ul>
              {project.numbers && (
                <dl className="mt-8 grid grid-cols-3 gap-4 border-t-2 border-bark pt-5">
                  {project.numbers.map((n) => (
                    <div key={n.label} className="flex flex-col-reverse justify-end gap-1.5">
                      <dt className="text-[15px] leading-snug">{n.label}</dt>
                      <dd className="display text-[clamp(1.7rem,3vw,2.6rem)] text-cobalt">{n.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-8 bg-cobalt text-white transition-colors hover:bg-bark"
                >
                  Visit live site <ArrowUpRight size={18} />
                </a>
              )}
              {project.isNDA && (
                <p className="mt-8 flex items-center gap-2 font-medium">
                  <Lock size={17} /> Client work under NDA, so the picture is an illustration.
                </p>
              )}
            </div>
            <div className="bg-leaf p-6 pb-10 md:p-12 md:pt-20">
              <h4 className="text-xl font-semibold">What it does</h4>
              <ul className="mt-5 space-y-4">
                {project.features?.map((f) => (
                  <li key={f} className="border-t-2 border-bark pt-3">{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

export default function Projects() {
  const reel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [travel, setTravel] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);

  const { scrollYProgress, scrollY } = useScroll({ target: reel, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * travel);
  // Cards lean into the direction of travel.
  const lean = useSpring(useTransform(useVelocity(scrollY), [-3000, 3000], [4, -4], { clamp: true }), {
    stiffness: 200,
    damping: 30,
  });
  const skewX = useTransform(lean, (v) => (travel ? v : 0));

  useEffect(() => {
    const wide = matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const measure = () => setTravel(wide.matches ? Math.max(0, track.current!.scrollWidth - innerWidth) : 0);
    const ro = new ResizeObserver(measure);
    ro.observe(track.current!);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  /** Keyboard users tab through the reel, so bring the focused card on screen. */
  const reveal = (e: React.FocusEvent<HTMLLIElement>) => {
    if (!travel || !e.target.matches(":focus-visible")) return;
    const top = reel.current!.getBoundingClientRect().top + scrollY.get();
    const left = Math.min(travel, Math.max(0, e.currentTarget.offsetLeft - innerWidth * 0.1));
    window.scrollTo({ top: top + left });
  };

  return (
    <section id="projects" className="bg-bark text-white">
      <div ref={reel} className="reel" style={{ "--travel": `${travel}px` } as React.CSSProperties}>
        <div className="reel-stage">
          <motion.ul ref={track} style={{ x }} className="reel-track gutter py-24 min-[900px]:py-0">
            <li className="flex flex-col justify-center min-[900px]:w-[min(52vw,720px)] min-[900px]:pr-16">
              <h2 className="display text-[clamp(3rem,7.6vw,7.5rem)]">Things I&apos;ve shipped</h2>
              <p className="mt-6 max-w-[42ch] text-lg md:text-xl">
                From AI agents and voice assistants to full-stack commerce. Open any project to see what it does and what went into it.
              </p>
            </li>
            {projects.map((p, i) => (
              <motion.li key={p.title} style={{ skewX }} onFocus={reveal} className="reel-card">
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  className={`group grid h-full w-full cursor-pointer overflow-hidden rounded-[2rem] text-left min-[900px]:grid-cols-[1.25fr_1fr] ${GROUNDS[i % GROUNDS.length]}`}
                >
                  <span className="relative block min-h-[230px] overflow-hidden">
                    <Picture project={p} sizes="(min-width: 900px) 45vw, 92vw" />
                  </span>
                  <span className="flex flex-col justify-between gap-6 p-6 lg:p-9">
                    <span className="flex items-start justify-between gap-4">
                      <span className="font-semibold">{p.category}</span>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bark text-white transition-transform duration-500 group-hover:rotate-180">
                        <Plus size={22} />
                      </span>
                    </span>
                    {p.numbers && (
                      <span className="flex gap-5">
                        {p.numbers.slice(0, 2).map((n) => (
                          <span key={n.label} className="block flex-1">
                            <span className="display block text-[clamp(1.7rem,2.6vw,2.6rem)]">{n.value}</span>
                            <span className="mt-1 block text-[15px] leading-snug">{n.label}</span>
                          </span>
                        ))}
                      </span>
                    )}
                    <span>
                      <span className="display block text-[clamp(1.6rem,2.7vw,2.7rem)] ">
                        {/* Keep "E-commerce" from breaking at its hyphen */}
                        {p.title.split(" ").map((w, n) => (
                          <Fragment key={n}><span className="whitespace-nowrap">{w}</span> </Fragment>
                        ))}
                      </span>
                      <span className="mt-4 block">{p.description}</span>
                      <span className="mt-4 block font-semibold">{p.techStack.slice(0, 4).join(", ")}</span>
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
      <Details project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
