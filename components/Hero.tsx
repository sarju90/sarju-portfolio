"use client";

import { useAnimationFrame, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";
import { BOX, Frame, LENS_OFFSET, lensPath } from "./glasses";

const LINES = personalInfo.name.split(" ");

const SOURCE = `export default function Sarju() {
  const [idea, setIdea] = useState(null);

  useEffect(() => {
    const listen = subscribe(setIdea);
    return () => listen.close();
  }, []);

  if (!idea) return <Curious />;

  return (
    <Interface
      scalable
      accessible
      responsive
      from={idea}
      to="${personalInfo.tagline}"
    />
  );
}

type Developer = {
  role: "${personalInfo.title}";
  location: "${personalInfo.location}";
  experience: "${personalInfo.experience}";
  stack: ["React.js", "Next.js",
    "React Native", "Python", "LLMs"];
};

`;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

const CAP = 0.74; // height of a capital letter, in ems

/**
 * Fill the width with both names using the font's own width axis. The first name takes the height;
 * the longer surname stays smaller so its letters keep an open, readable shape.
 */
function fitName(root: HTMLElement) {
  const lines = [...root.querySelectorAll<HTMLElement>(".hero-line")];
  const box = lines[0].parentElement!;
  const width = box.clientWidth;
  const narrow = width < 700;
  let room = box.clientHeight * 0.94;

  // The code layer has shorter text around the name, so give it the same rows or the letters drift apart.
  const [seen, source] = root.querySelectorAll<HTMLElement>(".hero-layer");
  source.style.gridTemplateRows = getComputedStyle(seen).gridTemplateRows;

  const fit = (i: number, narrowest: number, height: number, maxTall: number) => {
    const el = lines[i];
    const measure = (stretch: number) => {
      el.style.fontSize = "100px";
      el.style.fontStretch = `${stretch}%`;
      return el.offsetWidth / 100;
    };
    // Tallest size that still fits at the narrowest allowed width, then widen to fill.
    const size = Math.min(height / CAP, width / measure(narrowest));
    let lo = narrowest;
    let hi = 150;
    for (let n = 0; n < 9; n++) {
      const mid = (lo + hi) / 2;
      if (measure(mid) * size > width) hi = mid;
      else lo = mid;
    }
    // On phones the first name runs out of width first, so make up some of the height.
    const tall = Math.min(maxTall, Math.max(1, height / (CAP * size)));
    // Both layers get identical values so they stay in register.
    for (const layer of [el, lines[i + LINES.length]]) {
      layer.style.fontSize = `${size}px`;
      layer.style.fontStretch = `${lo}%`;
      layer.style.transform = `scaleY(${tall})`;
      layer.style.marginBlock = `${(CAP * size * (tall - 1)) / 2}px`;
    }
    return CAP * size * tall;
  };

  for (let i = LINES.length - 1; i > 0; i--) room -= fit(i, 108, room * 0.3, 1) * 1.35;
  fit(0, narrow ? 56 : 72, room, narrow ? 1.6 : 1);

  // Where the glasses rest: the middle of the first name, clear of the surname.
  const first = lines[0].getBoundingClientRect();
  const stage = seen.getBoundingClientRect();
  return (first.top + first.height / 2 - stage.top) / stage.height;
}

function Name({ as: Tag }: { as: "h1" | "div" }) {
  return (
    <Tag className="hero-name" aria-label={Tag === "h1" ? personalInfo.name : undefined}>
      {LINES.map((line, l) => (
        <span key={line} className="hero-line" aria-hidden>
          {[...line].map((c, i) => (
            <span key={i} className="hero-letter" style={{ "--i": i + l * 4 } as React.CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const flood = useRef<HTMLDivElement>(null);
  const frame = useRef<SVGGElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const pos = useRef({ x: NaN, y: -300, r: -0.5 });
  const restY = useRef(0.4);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });

  useEffect(() => {
    const el = root.current!;
    const fit = () => {
      restY.current = fitName(el);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el.querySelector(".hero-name")!);
    const show = () => {
      fit();
      el.dataset.fitted = "";
    };
    document.fonts.ready.then(show);
    // Never keep the name hidden for a slow font.
    const late = setTimeout(show, 1500);
    return () => {
      ro.disconnect();
      clearTimeout(late);
    };
  }, []);

  useAnimationFrame((time, delta) => {
    if (!source.current || !frame.current || window.scrollY > window.innerHeight * 2.5) return;
    const w = source.current.clientWidth;
    const h = source.current.clientHeight;
    const p = pos.current;
    if (Number.isNaN(p.x)) p.x = w / 2;

    // Rest across the name, drifting until a pointer takes over.
    const t = reduced ? 0 : time / 1000;
    const narrow = w < 700;
    const rest = {
      x: w * (0.5 + Math.sin(t * 0.55) * (narrow ? 0.12 : 0.05)),
      y: h * (restY.current + Math.sin(t * 0.8) * (narrow ? 0.04 : 0.025)),
    };
    const goal = pointer.current ?? rest;
    const ease = reduced ? 1 : 1 - Math.exp(-delta / 130);
    const dx = goal.x - p.x;
    p.x += dx * ease;
    p.y += (goal.y - p.y) * ease;
    p.r += (clamp((dx / w + 1) / 2) * 0.7 - 0.35 - p.r) * ease;

    // Scrolling walks the visitor through the right-hand lens.
    const z = reduced ? 0 : clamp(scrollYProgress.get() / 0.85);
    const zoom = z * z * (3 - 2 * z);
    const base = Math.min(w * (narrow ? 0.92 : 0.58), 940) / BOX.w;
    const full = Math.hypot(w, h) / 2 / 58;
    const scale = base * Math.pow(full / base, zoom);
    const angle = p.r * (1 - zoom);
    const near = clamp(zoom * 2.5);
    const x = p.x * (1 - near) + (w / 2 - LENS_OFFSET * scale) * near;
    const y = p.y * (1 - near) + (h / 2) * near;

    const clip = `path("${lensPath(false, x, y, scale, angle)}${lensPath(true, x, y, scale, angle)}")`;
    source.current.style.clipPath = clip;
    frame.current.setAttribute(
      "transform",
      `translate(${x} ${y}) rotate(${(angle * 180) / Math.PI}) scale(${scale}) translate(${-BOX.cx} ${-BOX.cy})`,
    );
    flood.current!.style.opacity = String(clamp((zoom - 0.45) / 0.4));
  });

  return (
    <section ref={root} id="top" className="hero relative">
      <div
        className="sticky top-0 h-screen overflow-hidden bg-leaf"
        onPointerMove={(e) => {
          pointer.current = { x: e.clientX, y: e.clientY - e.currentTarget.getBoundingClientRect().top };
        }}
        onPointerLeave={() => {
          pointer.current = null;
        }}
      >
        {/* What visitors see */}
        <div className="hero-layer">
          <div className="flex justify-between gap-6 font-semibold">
            <p>{personalInfo.title}</p>
            <p className="text-right max-sm:hidden">{personalInfo.location}</p>
          </div>
          <Name as="h1" />
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-2">
              <p className="font-semibold sm:hidden">{personalInfo.location}</p>
              <p className="max-w-[28ch] text-xl leading-snug font-medium md:text-2xl">{personalInfo.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn bg-bark text-leaf transition-colors hover:bg-cobalt hover:text-white">
                See my work <ArrowDown size={18} />
              </a>
              <a
                href="#contact"
                className="btn border-2 border-bark transition-colors hover:bg-bark hover:text-leaf max-sm:hidden"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* What Sarju sees: only visible through the lenses */}
        <div
          ref={source}
          aria-hidden
          className="hero-source pointer-events-none absolute inset-0 bg-bark text-leaf"
          style={{ clipPath: "circle(0)" }}
        >
            <div className="hero-layer font-mono">
              <div className="flex justify-between gap-6 text-sm">
                <p>{"<p>{role}</p>"}</p>
                <p className="text-right max-sm:hidden">{"<p>{location}</p>"}</p>
              </div>
              <Name as="div" />
              <div className="flex flex-wrap items-end justify-between gap-5 text-sm">
                <p className="max-w-[28ch] text-xl md:text-2xl">{"<p>{tagline}</p>"}</p>
                <p className="flex h-[52px] items-center">{'<a href="#projects">'}</p>
              </div>
            </div>
            <div className="hero-code">{SOURCE.repeat(4)}</div>
            {/* Fills with the next section's colour on the way through */}
            <div ref={flood} className="absolute inset-0 bg-cobalt opacity-0" />
        </div>

        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
          <g ref={frame} transform="translate(-9999 0)">
            <Frame />
          </g>
        </svg>
      </div>
    </section>
  );
}
