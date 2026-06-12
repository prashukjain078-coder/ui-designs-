import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Import custom elements
import CanvasBackground from "./components/CanvasBackground";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Manifesto from "./components/Manifesto";
import AboutGrid from "./components/AboutGrid";
import ParallelShowcase from "./components/ParallelShowcase";
import ServicesSection from "./components/ServicesSection";
import StatsCounter from "./components/StatsCounter";
import TimelineProcess from "./components/TimelineProcess";
import CapabilitiesGrid from "./components/CapabilitiesGrid";
import TestimonialsLoop from "./components/TestimonialsLoop";
import ContactSection from "./components/ContactSection";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loadPercentage, setLoadPercentage] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [navOpacity, setNavOpacity] = useState(1);
  const scrollProgressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 1. Initial Interactive Page Loader Simulation
    let count = 0;
    const loaderInterval = setInterval(() => {
      count += Math.floor(Math.random() * 8) + 4;
      if (count >= 100) {
        count = 100;
        clearInterval(loaderInterval);
        
        // Loader exit timeline transition
        const exitTl = gsap.timeline({
          onComplete: () => {
            setLoadingComplete(true);
          }
        });

        exitTl.to(".loader-percentage", {
          opacity: 0,
          y: -15,
          duration: 0.4,
          ease: "power2.in"
        })
        .to(".loader-bar-fill", {
          scaleX: 1,
          duration: 0.2
        })
        .to("#loader-screen", {
          yPercent: -100,
          duration: 0.75,
          ease: "power3.inOut"
        });
      }
      setLoadPercentage(count);
    }, 45);

    // 2. High-performance Lenis Smooth Scroll Setup (consistent with master builder guidelines)
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential easing
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Direct Ticker Connection
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // convert seconds to milliseconds
    });

    gsap.ticker.lagSmoothing(0);

    // 3. Dynamic Scroll Progress Bar Tracker
    if (scrollProgressRef.current) {
      gsap.to(scrollProgressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        }
      });
    }

    // 4. Navigation soft hide on scroll limit proximity
    ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        // Soft hide nav near the absolute contact bottom block
        if (self.progress > 0.96) {
          setNavOpacity(0);
        } else {
          setNavOpacity(1);
        }
      }
    });

    return () => {
      clearInterval(loaderInterval);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const handleNavAnchorScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-x-hidden selection:bg-[#d4ff00] selection:text-[#050505]">
      {/* Absolute high-end noise layer */}
      <div className="noise-overlay" />

      {/* Dynamic top-edge scroll progress metric */}
      <div
        ref={scrollProgressRef}
        className="fixed top-0 left-0 w-full h-[3px] bg-[#d4ff00] origin-left scale-x-0 z-[10000] pointer-events-none"
      />

      {/* Custom Particle Space Background */}
      <CanvasBackground />

      {/* Premium custom mouse follow coordinates cursor */}
      <CustomCursor />

      {/* INTRODUCTORY LOADING COVER MODULE */}
      {!loadingComplete && (
        <div
          id="loader-screen"
          className="fixed inset-0 bg-[#050505] z-[99999] flex flex-col justify-center items-center pointer-events-none"
        >
          {/* Decorative design aesthetics inside cover */}
          <div className="absolute top-12 font-mono text-[9px] text-white/30 tracking-[0.3em] uppercase">
            ESTABLISHING SECURE_VOID CONTEXT_LAYER
          </div>

          <div className="flex flex-col items-center gap-6">
            <h2 className="text-4xl font-black uppercase text-white tracking-[0.25em]">
              VOID
            </h2>

            {/* Dynamic progression digits */}
            <div className="loader-percentage font-mono text-xs text-[#d4ff00]/80 tracking-widest mt-2">
              LOAD_INTEGRITY::{loadPercentage}%
            </div>

            {/* Loader progress bar container */}
            <div className="w-[180px] h-[1px] bg-white/10 relative overflow-hidden">
              <div
                className="loader-bar-fill absolute top-0 left-0 h-full bg-[#d4ff00] transition-all duration-100 ease-out origin-left"
                style={{ width: `${loadPercentage}%` }}
              />
            </div>
          </div>

          <div className="absolute bottom-12 font-mono text-[9px] text-[#d4ff00]/40 tracking-widest">
            PORT::3000 // PROTOCOL::SECURE_REACT19
          </div>
        </div>
      )}

      {/* GLOBAL ATMOSPHERIC HEADER */}
      <nav
        className="fixed top-0 left-0 w-full px-6 md:px-16 py-8 flex justify-between items-center z-[1000] select-none transition-all duration-500 transform pointer-events-auto mix-blend-difference"
        style={{
          opacity: navOpacity,
          transform: navOpacity === 0 ? "translateY(-20px)" : "translateY(0)"
        }}
      >
        <span
          className="text-lg font-black tracking-[0.15em] text-white cursor-none hover:text-[#d4ff00] transition-colors"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          VOID
        </span>

        <div className="flex gap-6 sm:gap-10 font-mono text-[10px] tracking-widest uppercase items-center">
          <button
            onClick={() => handleNavAnchorScroll("work")}
            className="interactive-element text-white/60 hover:text-[#d4ff00] transition-colors duration-200 cursor-none"
          >
            Work
          </button>
          <button
            onClick={() => handleNavAnchorScroll("services")}
            className="interactive-element text-white/60 hover:text-[#d4ff00] transition-colors duration-200 cursor-none"
          >
            Disciplines
          </button>
          <button
            onClick={() => handleNavAnchorScroll("about")}
            className="interactive-element text-white/60 hover:text-[#d4ff00] transition-colors duration-200 cursor-none"
          >
            About
          </button>
          <button
            onClick={() => handleNavAnchorScroll("contact")}
            className="interactive-element text-[#d4ff00] hover:text-white transition-colors duration-200 cursor-none"
          >
            Trigger
          </button>
        </div>
      </nav>

      {/* SEQUENTIAL ATMOSPHERIC MODULE LAYOUT */}
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Manifesto />
        <AboutGrid />
        <ParallelShowcase />
        <ServicesSection />
        <StatsCounter />
        <TimelineProcess />
        <CapabilitiesGrid />
        <TestimonialsLoop />
        <ContactSection />
      </main>
    </div>
  );
}
