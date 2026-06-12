import React, { useEffect, useRef, MouseEvent } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textScrambleRef = useRef<{ [key: string]: string }>({
    "WE BUILD": "WE BUILD",
    "THE FUTURE": "THE FUTURE",
    "NOW.": "NOW.",
  });

  const scrambleChars = "ABCDEFGHJKLMNOPQRSTUVWXYZ0123456789@#$%&*+";

  const handleScramble = (e: MouseEvent<HTMLSpanElement>) => {
    const el = e.currentTarget;
    const originalText = el.getAttribute("data-text") || el.textContent || "";
    let iteration = 0;
    const originalChars = originalText.split("");

    const interval = setInterval(() => {
      el.textContent = originalChars
        .map((char, index) => {
          if (index < iteration) {
            return originalText[index];
          }
          if (char === " ") return " ";
          return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        })
        .join("");

      iteration += 1 / 3;
      if (iteration >= originalText.length) {
        clearInterval(interval);
        el.textContent = originalText;
      }
    }, 25);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split letter character repulsion physics
    const chars = container.querySelectorAll(".kinetic-char");

    const onMouseMove = (e: MouseEvent) => {
      chars.forEach((char) => {
        const rect = char.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 100; // range of interactive impact

        if (dist < radius) {
          // Dynamic force inversely proportional to distance
          const force = (1 - dist / radius) * 18;
          const angle = Math.atan2(dy, dx);
          // Push away from mouse
          gsap.to(char, {
            x: -Math.cos(angle) * force,
            y: -Math.sin(angle) * force,
            color: "#d4ff00",
            duration: 0.3,
            ease: "power2.out",
          });
        } else {
          // Elastic return to original coordinate anchor points
          gsap.to(char, {
            x: 0,
            y: 0,
            color: char.getAttribute("data-color") || "#f0f0f0",
            duration: 0.6,
            ease: "elastic.out(1, 0.45)",
          });
        }
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    // Initial load animation for hero text lines
    gsap.fromTo(
      container.querySelectorAll(".hero-fade-in"),
      { opacity: 0, y: 35 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.15, delay: 0.2 }
    );

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  const renderWordWithLetters = (word: string, color: string = "#f0f0f0") => {
    return (
      <span
        className="inline-block whitespace-nowrap select-none hover:text-[#d4ff00] transition-colors duration-200 cursor-none"
        onMouseEnter={handleScramble}
        data-text={word}
      >
        {word.split("").map((ch, idx) => (
          <span
            key={idx}
            className="kinetic-char inline-block"
            data-color={color}
            style={{ color }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    );
  };

  const handleScrollToWork = (e: MouseEvent) => {
    e.preventDefault();
    const targetSection = document.getElementById("work");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-end px-6 md:px-16 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Background layout coordinates details */}
      <div className="absolute top-28 left-6 md:left-16 font-mono text-[9px] text-white/20 tracking-widest hidden md:block select-none">
        DIV | SYSTEM :: LATITUDE 52.5200 // LONGITUDE 13.4050
      </div>

      <div className="hero-fade-in mb-8">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40">
          EST. 2019 — Digital Synthesis Studio
        </span>
      </div>

      <h1 className="hero-fade-in text-[11vw] sm:text-[9vw] font-black leading-[0.88] uppercase tracking-tighter max-w-5xl select-none text-white flex flex-col gap-2">
        <span className="block overflow-hidden">
          {renderWordWithLetters("WE BUILD", "#f0f0f0")}
        </span>
        <span className="block overflow-hidden">
          {renderWordWithLetters("THE FUTURE", "#f0f0f0")}
        </span>
        <span className="block overflow-hidden sm:pl-32">
          {renderWordWithLetters("NOW.", "#d4ff00")}
        </span>
      </h1>

      <div className="hero-fade-in mt-12 md:mt-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <p className="max-w-[420px] text-sm md:text-base leading-relaxed text-white/50 font-light">
          We craft spatial digital experiences at the absolute intersection of art and computing. No templates. No aesthetic safety. Only the sublime.
        </p>

        {/* Magnetic Button Container */}
        <div className="group relative">
          <a
            href="#work"
            onClick={handleScrollToWork}
            className="interactive-element flex items-center justify-center gap-4 px-8 py-5 border border-white/10 rounded-full font-mono text-xs tracking-widest uppercase transition-all duration-300 hover:border-[#d4ff00] hover:text-[#d4ff00] bg-black/40 backdrop-blur-sm"
          >
            Explore Portfolio
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
              [ → ]
            </span>
          </a>
        </div>
      </div>

      {/* Hero vertical scroll track hint */}
      <div className="absolute bottom-16 right-6 md:right-16 flex flex-col items-center gap-4 select-none hidden md:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/30 vertical-text origin-bottom">
          SCROLL TO EXPLORE
        </span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[#d4ff00] animate-[shimmer-down_2s_infinite]" />
        </div>
      </div>

      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          transform: rotate(180deg);
        }
        @keyframes shimmer-down {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
}
