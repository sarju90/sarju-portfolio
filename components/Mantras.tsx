import { Fragment } from "react";
import { mantras } from "@/data/portfolio-data";
import { Glasses } from "./glasses";

export default function Mantras() {
  const run = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {mantras.map((m, i) => (
        <Fragment key={m}>
          <p className="display px-8 text-3xl whitespace-nowrap max-md:text-2xl motion-reduce:whitespace-normal">{m}</p>
          <Glasses id={`mantra-${hidden}-${i}`} className="w-20 shrink-0" color="#2a1610" edge="#8c5a48" />
        </Fragment>
      ))}
    </div>
  );
  return (
    <section aria-label="My principles" className="overflow-hidden bg-leaf py-7">
      <div className="marquee">
        {run(false)}
        <div className="motion-reduce:hidden">{run(true)}</div>
      </div>
    </section>
  );
}
