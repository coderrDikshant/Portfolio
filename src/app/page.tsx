import AnimatedBackground from "@/components/background/AnimatedBackground";
import CursorGlow from "@/components/ui/CursorGlow";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Stats from "@/components/sections/Stats";
import TechStack from "@/components/sections/TechStack";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <AnimatedBackground />
      <CursorGlow />
      <Navbar />
      <CommandPalette />

      <main id="main" className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Stats />
        <TechStack />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
