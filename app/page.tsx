import Motion from "@/components/Motion";
import Dock from "@/components/Dock";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Mantras from "@/components/Mantras";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Motion>
      <Dock />
      <main>
        <Hero />
        <About />
        <Experience />
        <Mantras />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </Motion>
  );
}
