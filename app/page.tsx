import Motion from "@/components/Motion";
import Dock from "@/components/Dock";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Mantras from "@/components/Mantras";
import Skills from "@/components/Skills";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Hire from "@/components/Hire";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Motion>
      <a
        href="#main"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-full bg-bark px-6 py-3 font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <Dock />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Mantras />
        <Skills />
        <Process />
        <Projects />
        <Hire />
        <Education />
        <Contact />
      </main>
    </Motion>
  );
}
