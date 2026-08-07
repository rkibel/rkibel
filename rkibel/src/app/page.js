import ContactFooter from "@/components/portfolio/ContactFooter";
import Experience from "@/components/portfolio/Experience";
import Hero from "@/components/portfolio/Hero";
import NavBar from "@/components/portfolio/NavBar";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import VisionCursor from "@/components/portfolio/VisionCursor";

export default function Home() {
  return (
      <main className="min-h-screen overflow-hidden bg-[#030712] text-slate-100">
      <NavBar />
      <VisionCursor />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <ContactFooter />
    </main>
  );
}
