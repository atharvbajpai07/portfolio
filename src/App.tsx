import { useScroll } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Scene from "./components/canvas/Scene";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import HUD from "./components/HUD";

function App() {
  const containerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    // Simulate loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-background text-on-surface font-mono selection:bg-primary/30 min-h-screen">
      
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col justify-center items-start p-10 sm:p-20 transition-opacity duration-1000">
          <div className="space-y-4">
            <div className="animate-[fade-in_1s_ease-out_forwards] text-primary overflow-hidden whitespace-nowrap border-r-2 border-primary w-fit pr-2">&gt; Initializing Portfolio...</div>
            <div className="animate-[fade-in_1s_ease-out_0.5s_forwards] opacity-0 text-primary overflow-hidden whitespace-nowrap border-r-2 border-primary w-fit pr-2">&gt; Analyzing Core Architecture...</div>
            <div className="animate-[fade-in_1s_ease-out_1s_forwards] opacity-0 text-primary overflow-hidden whitespace-nowrap border-r-2 border-primary w-fit pr-2">&gt; Establishing Neural Link...</div>
            <div className="animate-[fade-in_1s_ease-out_1.5s_forwards] opacity-0 text-primary overflow-hidden whitespace-nowrap border-r-2 border-primary w-fit pr-2">&gt; Access Granted.</div>
          </div>
        </div>
      )}

      {/* Global HUD */}
      <HUD />

      {/* Global 3D WebGL Scene */}
      <Scene scrollProgress={scrollYProgress} />

      {/* Content wrapper */}
      <div className={`relative z-10 flex flex-col items-center transition-opacity duration-2000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar />
        <main className="w-full max-w-7xl px-6 sm:px-12 md:px-24 flex flex-col gap-[80px] pb-32">
          <Hero />
          <Experience />
          <Work />
          <Skills />
          <Contact />
        </main>
      </div>

    </div>
  );
}

export default App;
