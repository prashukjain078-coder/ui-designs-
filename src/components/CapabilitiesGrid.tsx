import React, { useEffect, useRef, MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAPABILITIES } from "../types";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Trigger visual staggers across tags on scrolling into viewport
    gsap.fromTo(
      container.querySelectorAll(".cap-tag"),
      { opacity: 0, scale: 0.9, y: 15 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: {
          amount: 1,
          from: "start",
        },
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
      }
    );
  }, []);

  // Soft elastic interactive spring tilt on individual tag hovers
  const handleTagMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      x: x * 10,
      y: y * 10,
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  const handleTagMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    gsap.to(el, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <section
      id="capabilities"
      ref={containerRef}
      className="px-6 md:px-16 py-32 border-b border-white/5 bg-[#050505] relative z-10 overflow-hidden"
    >
      <div className="flex justify-between items-end mb-20 flex-wrap gap-8">
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
            OUR INSTRUMENTS
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-none">
            CAPABILITY RECEPTORS
          </h2>
        </div>
        <p className="max-w-xs text-sm text-white/40 leading-relaxed font-light">
          A list of specific system protocols and engineering competencies we maintain at peak fidelity.
        </p>
      </div>

      {/* Tags flex lattice */}
      <div className="flex flex-wrap gap-3 md:gap-4 justify-start max-w-5xl mx-auto">
        {CAPABILITIES.map((cap, idx) => (
          <div
            key={idx}
            onMouseMove={handleTagMouseMove}
            onMouseLeave={handleTagMouseLeave}
            className="cap-tag interactive-element px-6 py-4 border border-white/5 bg-white/[0.015] text-white/70 rounded-full font-mono text-[11px] tracking-widest uppercase transition-colors duration-300 hover:bg-[#d4ff00] hover:text-[#050505] hover:border-[#d4ff00] cursor-none select-none"
          >
            {cap}
          </div>
        ))}
      </div>
    </section>
  );
}
