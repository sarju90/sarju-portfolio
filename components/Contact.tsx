"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { personalInfo } from "@/data/portfolio-data";
import { Glasses, LENS_OFFSET } from "./glasses";

const LINE = "Let's talk";
const EYES = [300 - LENS_OFFSET, 300 + LENS_OFFSET];

const links = [
  { label: "GitHub", href: personalInfo.github, icon: FaGithub },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: FaLinkedin },
  { label: "WhatsApp", href: personalInfo.whatsapp, icon: FaWhatsapp },
];

const direct = [
  {
    label: "Call me",
    what: "phone number",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    icon: Phone,
    look: "bg-cobalt text-white",
    badge: "bg-leaf text-bark",
    motion: "ringing",
  },
  {
    label: "Email me",
    what: "email address",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
    look: "bg-bark text-white",
    badge: "bg-petal text-bark",
    motion: "",
  },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const inView = useInView(root);
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState("");

  useEffect(() => {
    if (!inView || reduced) return;
    const pupils = face.current!.querySelectorAll<SVGGElement>("[data-pupil]");
    const letters = [...line.current!.children] as HTMLElement[];
    const widths = letters.map(() => 100);
    let mouse: { x: number; y: number } | null = null;
    let raf = 0;

    const move = (e: PointerEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
    };
    const frame = (now: number) => {
      const box = face.current!.getBoundingClientRect();
      const unit = box.width / 600;
      // With no pointer around, look about and let a wave run through the letters.
      const x = mouse?.x ?? innerWidth * (0.5 + 0.5 * Math.sin(now / 1100));
      const y = mouse?.y ?? box.top + box.height * (0.5 + Math.cos(now / 1700));
      pupils.forEach((p, i) => {
        const dx = x - (box.left + EYES[i] * unit);
        const dy = y - (box.top + box.height / 2);
        const reach = Math.min(1, Math.hypot(dx, dy) / 220) * 34;
        const a = Math.atan2(dy, dx);
        p.setAttribute("transform", `translate(${Math.cos(a) * reach * 1.4} ${Math.sin(a) * reach})`);
      });
      const at = (x / innerWidth) * letters.length;
      letters.forEach((el, i) => {
        const goal = 60 + 90 * Math.exp(-(((i + 0.5 - at) / 1.7) ** 2));
        widths[i] += (goal - widths[i]) * 0.12;
        el.style.fontStretch = `${widths[i].toFixed(1)}%`;
      });
      raf = requestAnimationFrame(frame);
    };
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(frame);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [inView, reduced]);

  const copy = async ({ value, href }: { value: string; href: string }) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      location.assign(href);
    }
  };

  const eye = (i: number) => (
    <>
      <rect x={EYES[i] - 125} y="20" width="250" height="180" fill="#fff" />
      <g className="blink">
        <g data-pupil={i}>
          <circle cx={EYES[i]} cy="110" r="42" fill="#2a1610" />
          <circle cx={EYES[i] + 14} cy="95" r="11" fill="#fff" />
        </g>
      </g>
    </>
  );

  return (
    <section id="contact" ref={root} className="overflow-hidden bg-leaf pt-24 pb-28 md:pt-32">
      <div className="gutter">
        <div ref={face} className="mx-auto w-[min(100%,640px)]">
          <Glasses id="contact" className="w-full" left={eye(0)} right={eye(1)} />
        </div>
      </div>

      <h2 className="sr-only">{LINE}</h2>
      <p
        ref={line}
        aria-hidden
        className="mt-10 flex justify-center font-display text-[15.5vw] leading-none font-black whitespace-pre"
      >
        {[...LINE].map((c, i) => <span key={i}>{c}</span>)}
      </p>

      <div className="gutter mt-10 md:mt-14">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1fr_1.3fr]">
          <p className="max-w-[44ch] text-xl md:text-2xl">
            Whether you want a product built or an experienced engineer on your team, tell me what you need and
            I&apos;ll tell you how I can help.
          </p>
          <div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {direct.map((d) => (
                <li key={d.label} className="relative">
                  <a
                    href={d.href}
                    aria-label={`${d.label}: ${d.value}`}
                    className={`flex items-center gap-4 rounded-[1.75rem] p-4 pr-18 transition-transform hover:-translate-y-1 active:scale-[0.97] ${d.look}`}
                  >
                    <span className={`flex size-16 shrink-0 items-center justify-center rounded-full ${d.badge}`}>
                      <d.icon size={28} strokeWidth={2.4} className={d.motion} aria-hidden />
                    </span>
                    <span className="text-2xl font-semibold tracking-tight whitespace-nowrap">{d.label}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(d)}
                    aria-label={`Copy ${d.what}`}
                    title={`Copy ${d.what}`}
                    className="absolute top-1/2 right-4 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white hover:text-bark"
                  >
                    {copied === d.value ? <Check size={18} /> : <Copy size={18} />}
                  </button>
                </li>
              ))}
            </ul>
            <p role="status" className="sr-only">{copied && `Copied ${copied}`}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {links.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn border-2 border-bark transition-[transform,background-color,color] hover:-translate-y-1 hover:bg-bark hover:text-leaf"
                  >
                    <Icon size={20} /> {label} <ArrowUpRight size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mx-auto mt-20 flex max-w-[1320px] flex-wrap justify-between gap-3">
          <p>© {new Date().getFullYear()} {personalInfo.name}</p>
          <p>{personalInfo.location}</p>
        </footer>
      </div>
    </section>
  );
}
