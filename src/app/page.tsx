import Hero from "@/components/ui/Hero";
import About from "@/components/ui/About";
import Skills from "@/components/ui/Skills";
import Education from "@/components/ui/Education";
import Projects from "@/components/ui/Projects";
import Achievements from "@/components/ui/Achievements";
import Contact from "@/components/ui/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-black">
      <Hero />
      <div className="w-full relative z-10 bg-black">
        <About />
        <Skills />
        <Education />
        <Projects />
        <Achievements />
        <Contact />
      </div>
    </main>
  );
}
