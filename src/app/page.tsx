import About from "@/components/About";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="relative w-full">
      <Cursor />
      <Navbar />
      <Hero />
      <Marquee />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
