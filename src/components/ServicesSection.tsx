import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../types";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (sectionRef.current) {
      // Stagger entrance transitions for service rows
      gsap.fromTo(
        sectionRef.current.querySelectorAll(".service-row"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  const toggleExpand = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="px-6 md:px-16 py-32 border-b border-white/5 bg-[#050505] relative z-10"
    >
      <div className="flex justify-between items-end mb-20 flex-wrap gap-8">
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
            OUR CORE EXPERTISE
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-none">
            SPECIFIC SKILLSETS
          </h2>
        </div>
        <p className="max-w-xs text-sm text-white/40 leading-relaxed font-light">
          We practice highly refined visual disciplines. We avoid generalized templates to deliver custom mechanics.
        </p>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col border-t border-white/5">
        {SERVICES.map((service, idx) => {
          const isExpanded = expandedIdx === idx;
          return (
            <div
              key={service.id}
              className={`service-row border-b border-white/5 transition-colors duration-300 cursor-none select-none ${
                isExpanded ? "bg-white/[0.015]" : "hover:bg-white/[0.005]"
              }`}
              onClick={() => toggleExpand(idx)}
            >
              {/* Header trigger block */}
              <div className="flex justify-between items-center py-8 px-4 flex-wrap sm:flex-nowrap gap-4">
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="font-mono text-xs text-[#d4ff00]/60 tracking-wider">
                    {service.number}
                  </span>
                  <h3 className="text-xl md:text-3xl font-black uppercase text-white tracking-tight">
                    {service.title}
                  </h3>
                </div>

                <div className="flex items-center gap-6">
                  {/* Small descriptor that hides on expand */}
                  <span
                    className={`text-xs text-white/30 hidden md:block max-w-[280px] font-light truncate transition-all duration-300 ${
                      isExpanded ? "opacity-0 translate-x-4 scale-95" : "opacity-100"
                    }`}
                  >
                    {service.desc}
                  </span>

                  {/* Accordion direction vector indicator */}
                  <div
                    className={`w-10 h-10 border border-white/10 rounded-full flex items-center justify-center font-mono text-sm text-white/40 transition-transform duration-350 ${
                      isExpanded ? "rotate-180 bg-[#d4ff00] text-[#050505] border-[#d4ff00]" : ""
                    }`}
                  >
                    {isExpanded ? "⌃" : "⌄"}
                  </div>
                </div>
              </div>

              {/* Expansive drawer containing detailed grids */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  isExpanded ? "max-h-[350px] pb-10" : "max-h-0"
                }`}
              >
                <div className="px-4 md:pl-[100px] grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div>
                    <h4 className="font-mono text-[9px] text-[#d4ff00] uppercase tracking-[0.2em] mb-3">
                      Core Concept Translation
                    </h4>
                    <p className="text-white/60 text-sm leading-relaxed max-w-md font-light">
                      {service.desc}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[9px] text-white/40 uppercase tracking-[0.2em] mb-4">
                      DELIVERABLES & PROCESS SPECIFICATIONS
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {service.details.map((detail, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-center gap-3 group/detail"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff00]/80 shrink-0 transition-transform group-hover/detail:scale-125" />
                          <span className="text-xs text-white/60 hover:text-white transition-colors">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
