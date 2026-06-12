import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "../types";

gsap.registerPlugin(ScrollTrigger);

export default function TimelineProcess() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fillLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const fillLine = fillLineRef.current;
    if (!container || !fillLine) return;

    // Track active timeline scrolls to drop down the fill indicator line
    gsap.fromTo(
      fillLine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 62%",
          end: "bottom 48%",
          scrub: 1.1,
        },
      }
    );

    // Stagger activation circles and text colors of steps
    const steps = container.querySelectorAll(".process-node");
    steps.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => {
          gsap.to(step.querySelector(".node-ring"), {
            borderColor: "#d4ff00",
            backgroundColor: "#d4ff00",
            color: "#050505",
            scale: 1.1,
            boxShadow: "0 0 16px rgba(212, 255, 0, 0.4)",
            duration: 0.4,
          });
          gsap.to(step.querySelector(".node-text"), {
            color: "#f0f0f0",
            opacity: 1,
            duration: 0.4,
          });
        },
        onLeaveBack: () => {
          gsap.to(step.querySelector(".node-ring"), {
            borderColor: "rgba(255, 255, 255, 0.1)",
            backgroundColor: "transparent",
            color: "rgba(255, 255, 255, 0.4)",
            scale: 1,
            boxShadow: "none",
            duration: 0.4,
          });
          gsap.to(step.querySelector(".node-text"), {
            color: "rgba(255, 255, 255, 0.25)",
            opacity: 0.8,
            duration: 0.4,
          });
        },
      });
    });
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="px-6 md:px-16 py-32 border-b border-white/5 bg-[#050505] relative z-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
            OUR TIMELINE PIPELINE
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-none">
            DEVELOPMENT SYNAPSE
          </h2>
        </div>
        <p className="max-w-xs text-sm text-white/40 leading-relaxed font-light">
          We transition ideas through consecutive logical gates with absolute accountability metrics.
        </p>
      </div>

      <div className="max-w-4xl mx-auto relative pl-12 sm:pl-20 mt-16 md:mt-24">
        {/* Background static timeline line */}
        <div className="absolute left-[24px] sm:left-[36px] top-4 bottom-4 w-[1px] bg-white/5 pointer-events-none" />

        {/* Foreground dynamic fill timeline line */}
        <div
          ref={fillLineRef}
          className="absolute left-[24px] sm:left-[36px] top-4 bottom-4 w-[1px] bg-[#d4ff00] origin-top pointer-events-none"
        />

        {/* Steps container */}
        <div className="flex flex-col gap-12 md:gap-20">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.id}
              className="process-node relative flex flex-col md:flex-row gap-6 md:gap-12 items-start"
            >
              {/* Pulsating active ring node */}
              <div
                className="node-ring absolute left-[-44px] sm:left-[-53px] top-0 w-11 h-11 border border-white/10 rounded-full flex items-center justify-center bg-[#050505] text-xs font-mono text-white/40 z-10 transition-all duration-300 pointer-events-none"
              >
                {step.number}
              </div>

              {/* Step info context */}
              <div className="node-text flex-1 text-white/20 pl-4">
                <div className="flex flex-wrap items-baseline gap-4 mb-2">
                  <span className="font-mono text-[9px] text-[#d4ff00] tracking-[0.2em] font-medium uppercase border border-[#d4ff00]/10 px-2.5 py-0.5 rounded-full bg-[#d4ff00]/5">
                    {step.phase}
                  </span>
                  <span className="font-mono text-[10px] text-white/30 tracking-widest">
                    GATE::{step.number}
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold uppercase text-white mb-4">
                  {step.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-2xl font-light">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
