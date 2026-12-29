"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { personalInfo, sections } from "@/data/portfolio-data";
import { Glasses } from "./glasses";

export default function Dock() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // A section is current while it crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ["top", ...sections.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  const cv = (
    <a
      href={personalInfo.cv}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 items-center gap-2 rounded-full bg-leaf px-5 font-semibold text-bark transition-colors hover:bg-white"
    >
      <FileText size={17} /> CV
    </a>
  );

  return (
    <motion.nav
      aria-label="Main"
      initial={{ y: 120 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.7 }}
      className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex flex-col items-center gap-3 px-4"
    >
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="pointer-events-auto w-full max-w-sm origin-bottom rounded-[2rem] bg-bark p-6 text-white md:hidden"
          >
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="display block py-2.5 text-3xl aria-[current]:text-leaf"
                  aria-current={active === s.id ? "location" : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-bark p-1.5 text-white ring-2 ring-white/25">
        <a href="#top" aria-label="Back to top" className="flex h-11 items-center rounded-full px-3.5">
          <Glasses id="dock" className="w-11" color="#d3e24b" edge="#fff" />
        </a>
        <ul className="isolate hidden md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className="relative flex h-11 items-center rounded-full px-3.5 text-[15px] font-medium lg:px-4"
              >
                {active === s.id && (
                  <motion.span
                    layoutId="dock-active"
                    className="absolute inset-0 -z-10 rounded-full bg-cobalt"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
                <span className="relative">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex h-11 cursor-pointer items-center gap-2 px-4 font-medium md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
          {open ? "Close" : "Menu"}
        </button>
        {cv}
      </div>
    </motion.nav>
  );
}
