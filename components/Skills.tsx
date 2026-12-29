"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Body, Engine } from "matter-js";
import { skills } from "@/data/portfolio-data";

const LOOK: Record<string, string> = {
  "AI Engineering": "bg-cobalt text-white",
  "Leadership and Product": "bg-[#14532d] text-white",
  Frontend: "bg-leaf text-bark",
  Mobile: "bg-petal text-bark",
  Backend: "bg-bark text-white",
  Data: "bg-sky text-bark",
  "Quality and Delivery": "bg-white text-bark",
};
const categories = Object.keys(LOOK);

type World = {
  engine: Engine;
  bodies: Body[];
  /** Float these pills to the top of the box in rows and hold them there. An empty list lets go. */
  lift: (indexes: number[]) => void;
  grab: (index: number, e: React.PointerEvent) => void;
  stop: () => void;
};

/** Centers for the given pills, laid out in rows from the top of the box. */
function rows(box: HTMLElement, pills: HTMLElement[], indexes: number[]) {
  const style = getComputedStyle(box);
  const left = parseFloat(style.paddingLeft);
  const right = box.clientWidth - parseFloat(style.paddingRight);
  const gap = parseFloat(style.columnGap);
  let x = left;
  let y = 0;
  return indexes.map((i) => {
    const { offsetWidth: w, offsetHeight: h } = pills[i];
    if (x > left && x + w > right) {
      x = left;
      y += h + gap;
    }
    const spot = { x: x + w / 2, y: y + h / 2 };
    x += w + gap;
    return spot;
  });
}

/** Hand the pills to a physics engine. Their place in the layout stays "home"; only transforms change. */
async function createWorld(box: HTMLElement, pills: HTMLElement[]): Promise<World> {
  const { default: M } = await import("matter-js");
  const engine = M.Engine.create();
  const { width, height } = box.getBoundingClientRect();
  const homes = pills.map((el) => ({
    x: el.offsetLeft + el.offsetWidth / 2,
    y: el.offsetTop + el.offsetHeight / 2,
  }));
  const bodies = pills.map((el, i) =>
    M.Bodies.rectangle(homes[i].x, homes[i].y, el.offsetWidth, el.offsetHeight, {
      chamfer: { radius: el.offsetHeight / 2 - 1 },
      restitution: 0.45,
      friction: 0.3,
      angle: (Math.random() - 0.5) * 0.3,
    }),
  );
  const wall = { isStatic: true };
  M.Composite.add(engine.world, [
    ...bodies,
    M.Bodies.rectangle(width / 2, height + 50, width * 3, 100, wall),
    M.Bodies.rectangle(width / 2, -350, width * 3, 100, wall),
    M.Bodies.rectangle(-50, height / 2, 100, height * 4, wall),
    M.Bodies.rectangle(width + 50, height / 2, 100, height * 4, wall),
  ]);

  const held = new Map<number, { x: number; y: number }>();
  const letGo = (i: number) => {
    held.delete(i);
    bodies[i].collisionFilter.mask = 0xffffffff;
  };

  let raf = 0;
  let last = performance.now();
  const frame = (now: number) => {
    M.Engine.update(engine, Math.min(now - last, 1000 / 60));
    last = now;
    held.forEach((to, i) => {
      const b = bodies[i];
      M.Body.setPosition(b, { x: b.position.x + (to.x - b.position.x) * 0.14, y: b.position.y + (to.y - b.position.y) * 0.14 });
      M.Body.setAngle(b, b.angle * 0.84);
      M.Body.setVelocity(b, { x: 0, y: 0 });
      M.Body.setAngularVelocity(b, 0);
    });
    bodies.forEach((b, i) => {
      pills[i].style.transform =
        `translate(${b.position.x - homes[i].x}px, ${b.position.y - homes[i].y}px) rotate(${b.angle}rad)`;
    });
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  let release = () => {};
  return {
    engine,
    bodies,
    lift: (indexes) => {
      [...held.keys()].forEach(letGo);
      const spots = rows(box, pills, indexes);
      indexes.forEach((i, n) => {
        // Shortest way back to level, however often the pill has rolled over.
        M.Body.setAngle(bodies[i], Math.atan2(Math.sin(bodies[i].angle), Math.cos(bodies[i].angle)));
        bodies[i].collisionFilter.mask = 0;
        held.set(i, spots[n]);
      });
    },
    grab: (index, e) => {
      release();
      letGo(index);
      const at = (ev: { clientX: number; clientY: number }) => {
        const r = box.getBoundingClientRect();
        return {
          x: Math.min(r.width, Math.max(0, ev.clientX - r.left)),
          y: Math.min(r.height, Math.max(0, ev.clientY - r.top)),
        };
      };
      const start = at(e);
      const body = bodies[index];
      const link = M.Constraint.create({
        pointA: start,
        bodyB: body,
        pointB: { x: start.x - body.position.x, y: start.y - body.position.y },
        length: 0,
        stiffness: 0.15,
        damping: 0.1,
      });
      M.Composite.add(engine.world, link);
      const move = (ev: PointerEvent) => {
        link.pointA = at(ev);
      };
      release = () => {
        M.Composite.remove(engine.world, link);
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", release);
        removeEventListener("pointercancel", release);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", release);
      addEventListener("pointercancel", release);
    },
    stop: () => {
      release();
      cancelAnimationFrame(raf);
      M.Engine.clear(engine);
    },
  };
}

export default function Skills() {
  const box = useRef<HTMLUListElement>(null);
  const world = useRef<World | null>(null);
  const wanted = useRef(false);
  const ready = useRef<Promise<void> | null>(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [loose, setLoose] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const pills = () => [...box.current!.children] as HTMLElement[];

  const drop = useCallback(() => {
    ready.current ??= (async () => {
      if (!box.current) return;
      wanted.current = true;
      setLoose(true);
      const els = pills();
      els.forEach((el) => delete el.dataset.settle);
      const w = await createWorld(box.current, els);
      // Tidied or unmounted while the engine was loading.
      if (!wanted.current) w.stop();
      else world.current = w;
    })();
    return ready.current;
  }, []);

  const tidy = useCallback(() => {
    wanted.current = false;
    ready.current = null;
    world.current?.stop();
    world.current = null;
    setLoose(false);
    setActive(null);
    if (!box.current) return;
    pills().forEach((el) => {
      el.dataset.settle = "";
      el.style.transform = "";
    });
  }, []);

  useEffect(() => {
    if (!seen || reduced) return;
    const id = setTimeout(drop, 700);
    return () => clearTimeout(id);
  }, [seen, reduced, drop]);

  useEffect(() => {
    // Pill sizes and walls change with the viewport width, so start over.
    let width = innerWidth;
    const onResize = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      tidy();
    };
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("resize", onResize);
      wanted.current = false;
      ready.current = null;
      world.current?.stop();
      world.current = null;
    };
  }, [tidy]);

  const pick = async (category: string) => {
    const next = category === active ? null : category;
    setActive(next);
    if (reduced) return;
    const indexes = skills.flatMap((s, i) => (s.category === next ? [i] : []));
    await drop();
    world.current?.lift(indexes);
    if (!next || !box.current) return;
    // On short screens, scroll just enough to show the whole group above the dock.
    const last = rows(box.current, pills(), indexes).at(-1)!;
    const hidden = box.current.getBoundingClientRect().top + last.y + 40 - (innerHeight - 90);
    if (hidden > 0) scrollBy({ top: hidden, behavior: "smooth" });
  };

  return (
    <section id="skills" className="overflow-hidden bg-ember pt-24 md:pt-32">
      <div className="gutter">
        <div className="mx-auto max-w-[1320px]">
          <div>
            <h2 className="display text-[clamp(2.6rem,8vw,7.5rem)]">Pick up my skills</h2>
            <p className="mt-5 max-w-[48ch] text-lg font-medium md:text-xl">
              Everything here gets thrown around on real projects. Go on, throw it. Or tap a group to bring it to the top:
            </p>
          </div>
        </div>
        <div className="mx-auto mt-7 flex max-w-[1320px] flex-wrap gap-2">
          <button
            type="button"
            onClick={loose ? tidy : drop}
            className="h-11 cursor-pointer rounded-full bg-bark px-5 font-semibold text-white transition-colors hover:bg-white hover:text-bark motion-reduce:hidden"
          >
            {loose ? "Tidy up" : "Let them fall"}
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => pick(c)}
              aria-pressed={active === c}
              className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full border-2 border-bark px-4 text-[15px] font-semibold transition-transform hover:-translate-y-1 active:translate-y-0 aria-pressed:bg-bark aria-pressed:text-white"
            >
              <span className={`size-4 rounded-full ${LOOK[c]} ${active === c ? "ring-2 ring-white" : ""}`} />
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={box}
        aria-label="Skills"
        className="gutter relative mt-8 flex min-h-[620px] flex-wrap content-start gap-2 pb-28 md:min-h-[640px] md:gap-3 md:pb-10"
      >
        {skills.map((s, i) => (
          <li
            key={s.name}
            onPointerDown={(e) => world.current?.grab(i, e)}
            className={`pill rounded-full px-5 py-2.5 text-lg font-semibold whitespace-nowrap md:px-8 md:py-4 md:text-3xl ${LOOK[s.category]} ${
              !active ? "" : s.category === active ? `z-10 ${reduced ? "-order-1" : ""}` : "opacity-25"
            }`}
          >
            {s.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
