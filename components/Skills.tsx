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
  toss: (indexes: number[]) => void;
  grab: (index: number, e: React.PointerEvent) => void;
  stop: () => void;
};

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

  let raf = 0;
  let last = performance.now();
  const frame = (now: number) => {
    M.Engine.update(engine, Math.min(now - last, 1000 / 60));
    last = now;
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
    toss: (indexes) =>
      indexes.forEach((i) => {
        M.Body.setVelocity(bodies[i], { x: (Math.random() - 0.5) * 14, y: -14 - Math.random() * 8 });
        M.Body.setAngularVelocity(bodies[i], (Math.random() - 0.5) * 0.3);
      }),
    grab: (index, e) => {
      release();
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
  const seen = useInView(box, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [loose, setLoose] = useState(false);

  const pills = () => [...box.current!.children] as HTMLElement[];

  const drop = useCallback(async () => {
    if (wanted.current || !box.current) return;
    wanted.current = true;
    setLoose(true);
    const els = pills();
    els.forEach((el) => delete el.dataset.settle);
    const w = await createWorld(box.current, els);
    // Tidied or unmounted while the engine was loading.
    if (!wanted.current) w.stop();
    else world.current = w;
  }, []);

  const tidy = useCallback(() => {
    wanted.current = false;
    world.current?.stop();
    world.current = null;
    setLoose(false);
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
      world.current?.stop();
      world.current = null;
    };
  }, [tidy]);

  const toss = (category: string) => {
    const indexes = skills.flatMap((s, i) => (s.category === category ? [i] : []));
    if (world.current) world.current.toss(indexes);
    else if (!reduced) drop().then(() => world.current?.toss(indexes));
  };

  return (
    <section id="skills" className="overflow-hidden bg-ember pt-24 md:pt-32">
      <div className="gutter">
        <div className="mx-auto max-w-[1320px]">
          <div>
            <h2 className="display text-[clamp(2.6rem,8vw,7.5rem)]">Pick up my skills</h2>
            <p className="mt-5 max-w-[48ch] text-lg font-medium md:text-xl">
              Everything here gets thrown around on real projects. Go on, throw it. Or toss one group at a time:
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
              onClick={() => toss(c)}
              className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full border-2 border-bark px-4 text-[15px] font-semibold transition-transform hover:-translate-y-1 active:translate-y-0"
            >
              <span className={`size-4 rounded-full ${LOOK[c]}`} />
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
            className={`pill rounded-full px-5 py-2.5 text-lg font-semibold whitespace-nowrap md:px-8 md:py-4 md:text-3xl ${LOOK[s.category]}`}
          >
            {s.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
