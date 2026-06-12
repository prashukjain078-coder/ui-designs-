import React, { useEffect, useRef, useState, MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../types";

gsap.registerPlugin(ScrollTrigger);

export default function ParallelShowcase() {
  const workSectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const workSection = workSectionRef.current;
    if (!track || !workSection) return;

    const panels = track.querySelectorAll(".h-panel");
    if (panels.length === 0) return;

    // Calculate total horizontal width to slide
    const totalPanels = panels.length;
    
    // Create horizontal scroll dynamic pinning timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: workSection,
        pin: true,
        scrub: 1.2,
        start: "top top",
        // Pinned path dynamic scaling
        end: () => `+=${track.scrollWidth - window.innerWidth + 200}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Track dynamic progressive slide index
          const progress = self.progress;
          const index = Math.min(
            Math.floor(progress * totalPanels),
            totalPanels - 1
          );
          setActiveSlide(index);
        },
      },
    });

    tl.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
    });

    // Clean up ScrollTrigger instances on component disposal
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === workSection) {
          trigger.kill(true);
        }
      });
    };
  }, []);

  // 3D perspective float tilt physics
  const handlePanelMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: x * 10,
      rotateX: -y * 10,
      transformPerspective: 800,
      duration: 0.35,
      ease: "power2.out",
    });

    const glowFill = el.querySelector(".panel-glow") as HTMLDivElement;
    if (glowFill) {
      const gX = e.clientX - rect.left;
      const gY = e.clientY - rect.top;
      gsap.to(glowFill, {
        background: `radial-gradient(circle 120px at ${gX}px ${gY}px, rgba(212, 255, 0, 0.08) 0%, transparent 100%)`,
        duration: 0.2,
      });
    }
  };

  const handlePanelMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
    });

    const glowFill = el.querySelector(".panel-glow") as HTMLDivElement;
    if (glowFill) {
      gsap.to(glowFill, {
        background: "transparent",
        duration: 0.4,
      });
    }
  };

  // Render highly-complex vector drawings organically inside SVGs to avoid loading external raster images
  const renderPanelVector = (id: string, color: string) => {
    switch (id) {
      case "orbit":
        return (
          <svg viewBox="0 0 480 320" className="w-full h-full text-white/5 opacity-80" fill="none" stroke="currentColor">
            <rect width="480" height="320" fill="none" />
            <radialGradient id="grad-orbit" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <rect width="480" height="320" fill="url(#grad-orbit)" stroke="none" />
            <circle cx="240" cy="160" r="90" strokeWidth="0.5" strokeDasharray="3,6" />
            <circle cx="240" cy="160" r="130" strokeWidth="0.5" strokeDasharray="1,12" />
            <circle cx="240" cy="160" r="45" stroke={color} strokeWidth="1" />
            <line x1="240" y1="30" x2="240" y2="290" strokeWidth="0.5" opacity="0.3" />
            <line x1="100" y1="160" x2="380" y2="160" strokeWidth="0.5" opacity="0.3" />
            <rect x="235" y="65" width="10" height="10" fill={color} className="animate-pulse" />
          </svg>
        );
      case "aqua":
        return (
          <svg viewBox="0 0 480 320" className="w-full h-full text-white/5 opacity-80" fill="none" stroke="currentColor">
            <rect width="480" height="320" fill="none" />
            <radialGradient id="grad-aqua" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <rect width="480" height="320" fill="url(#grad-aqua)" stroke="none" />
            <path d="M 60,180 Q 150,110 240,180 T 420,180" stroke={color} strokeWidth="1.2" />
            <path d="M 60,210 Q 150,140 240,210 T 420,210" opacity="0.5" strokeWidth="0.5" />
            <path d="M 60,150 Q 150,80 240,150 T 420,150" opacity="0.3" strokeWidth="0.5" />
            <circle cx="240" cy="180" r="6" fill={color} />
            <circle cx="330" cy="120" r="12" stroke={color} strokeWidth="0.5" />
          </svg>
        );
      case "ember":
        return (
          <svg viewBox="0 0 480 320" className="w-full h-full text-white/5 opacity-80" fill="none" stroke="currentColor">
            <rect width="480" height="320" fill="none" />
            <radialGradient id="grad-ember" cx="40%" cy="60%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <rect width="480" height="320" fill="url(#grad-ember)" stroke="none" />
            <polygon points="240,65 350,235 130,235" stroke={color} strokeWidth="1" />
            <polygon points="240,95 320,220 160,220" strokeWidth="0.5" strokeDasharray="2,4" />
            <line x1="240" y1="65" x2="240" y2="235" strokeWidth="0.5" opacity="0.4" />
            <circle cx="240" cy="150" r="18" fill="none" stroke={color} strokeWidth="0.5" />
          </svg>
        );
      case "aurum":
        return (
          <svg viewBox="0 0 480 320" className="w-full h-full text-white/5 opacity-80" fill="none" stroke="currentColor">
            <rect width="480" height="320" fill="none" />
            <radialGradient id="grad-aurum" cx="60%" cy="40%" r="55%">
              <stop offset="0%" stopColor={color} stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <rect width="480" height="320" fill="url(#grad-aurum)" stroke="none" />
            <path d="M 80,100 L 400,100 L 400,220 L 80,220 Z M 110,130 L 370,130 L 370,190 L 110,190 Z" strokeWidth="0.5" />
            <path d="M 120,160 C 200,110 280,210 360,160" stroke={color} strokeWidth="1" />
            <circle cx="150" cy="145" r="3" fill={color} />
            <circle cx="280" cy="178" r="3" fill={color} />
          </svg>
        );
      case "verdant":
        return (
          <svg viewBox="0 0 480 320" className="w-full h-full text-white/5 opacity-80" fill="none" stroke="currentColor">
            <rect width="480" height="320" fill="none" />
            <radialGradient id="grad-verdant" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity="0.25" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <rect width="480" height="320" fill="url(#grad-verdant)" stroke="none" />
            <rect x="140" y="80" width="200" height="160" strokeWidth="0.5" rx="4" />
            <line x1="140" y1="120" x2="340" y2="120" strokeWidth="0.5" />
            <line x1="140" y1="160" x2="340" y2="160" strokeWidth="0.5" />
            <line x1="140" y1="200" x2="340" y2="200" strokeWidth="0.5" />
            <circle cx="240" cy="140" r="28" stroke={color} strokeWidth="1" />
            <line x1="240" y1="112" x2="240" y2="168" stroke={color} strokeWidth="0.5" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="work"
      ref={workSectionRef}
      className="relative min-h-screen bg-[#050505] overflow-hidden"
    >
      <div className="absolute top-20 left-6 md:left-16 z-20 pointer-events-none">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-2">
          CURATED CASE STUDIES
        </span>
        <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-tighter">
          SELECTED SHIPS
        </h2>
      </div>

      <div
        ref={trackRef}
        className="flex h-screen items-center pl-6 md:pl-16 pr-[20vw] gap-8 md:gap-12 will-change-transform pt-16 md:pt-24"
      >
        {PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            onMouseMove={handlePanelMouseMove}
            onMouseLeave={handlePanelMouseLeave}
            className="h-panel shrink-0 w-[82vw] sm:w-[480px] h-[64vh] relative flex flex-col border border-white/5 bg-white/[0.01] overflow-hidden rounded-[20px] transition-colors duration-500 hover:border-white/10 group cursor-none"
          >
            {/* Spotlight hover radial shader */}
            <div className="panel-glow absolute inset-0 pointer-events-none transition-all duration-300" />

            {/* Slide Index Count */}
            <span className="absolute top-6 right-6 font-mono text-xs text-white/30 tracking-widest z-10">
              {project.number} / {PROJECTS.length.toString().padStart(2, "0")}
            </span>

            {/* Render Embedded Procedural Vector Pattern */}
            <div
              className="w-full h-[58%] border-b border-white/5 overflow-hidden flex items-center justify-center relative p-4 transition-transform duration-500 group-hover:scale-[1.02]"
              style={{ background: project.gradient }}
            >
              {renderPanelVector(project.id, project.color)}
            </div>

            {/* Content area */}
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.25em] block mb-2"
                  style={{ color: project.themeColor }}
                >
                  {project.tag}
                </span>
                <h3 className="text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#d4ff00] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-xs md:text-sm text-white/50 leading-relaxed mt-3 font-light max-w-sm">
                  {project.desc}
                </p>
              </div>

              {/* Dynamic decorative launch trigger indicator */}
              <div
                className="absolute bottom-6 right-8 w-10 h-10 border border-white/5 rounded-full flex items-center justify-center font-mono text-xs text-white/30 transition-all duration-350 group-hover:bg-[#d4ff00] group-hover:text-[#050505] group-hover:border-[#d4ff00] group-hover:rotate-45"
              >
                [ ↗ ]
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dynamic Slide Counter dots indicator mapping pinned state */}
      <div className="absolute bottom-[24%] left-1/2 -translate-x-1/2 flex gap-3 z-20 pointer-events-none hidden sm:flex">
        {PROJECTS.map((_, idx) => (
          <div
            key={idx}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              activeSlide === idx ? "bg-[#d4ff00] scale-150 shadow-[0_0_10px_rgba(212,255,0,0.5)]" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
