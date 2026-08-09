import ContactFooter from "@/components/portfolio/ContactFooter";
import ContactModal from "@/components/ContactModal";
import FloatingMessageButton from "@/components/FloatingMessageButton";
import Experience from "@/components/portfolio/Experience";
import Hero from "@/components/portfolio/Hero";
import NavBar from "@/components/portfolio/NavBar";
import Projects from "@/components/portfolio/Projects";
import { TechFocusProvider } from "@/components/portfolio/TechFocusProvider";
import VisionCursor from "@/components/portfolio/VisionCursor";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030712] text-slate-100">
      <NavBar />
      <VisionCursor />
      <ContactModal />
      <FloatingMessageButton />
      <Hero />
      <TechFocusProvider>
        <Experience />
        <Projects />
      </TechFocusProvider>
      <ContactFooter />
    </main>
  );
}
