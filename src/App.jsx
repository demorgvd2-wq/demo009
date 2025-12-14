import React, { Suspense, useEffect } from "react";
import Lenis from '@studio-freight/lenis'
import Dock from "./components/Dock";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import AIPlayground from "./sections/AIPlayground";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

const App = () => {
  useEffect(() => {
    const lenis = new Lenis()

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, [])

  return (
    <div className="bg-cosmic-bg min-h-screen text-white overflow-hidden selection:bg-neon-cyan selection:text-black">
      <Dock />

      <main className="flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AIPlayground />
        <Experience />
        <Contact />
      </main>

    </div>
  );
};

export default App;
