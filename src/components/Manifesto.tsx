import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  const manifestoText = 
    "We believe digital experiences should challenge human perception. True design does not decorate — it distills. We discard templates, grids from the past, and uninspired interfaces to synthesize visual systems that respond to proximity, weight, and friction. Our code is raw. Our geometry is absolute. We live in the tension between kinetic chaos and visual absolute mathematical order.";

  const words = manifestoText.split(" ");
  const highlightWords = ["challenge", "perception", "distills", "tension", "kinetic", "chaos", "order"];

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const spans = el.querySelectorAll(".manifesto-word");

    // Standard high-performance ScrollTrigger block
    gsap.fromTo(
      spans,
      { opacity: 0.15, color: "rgba(240, 240, 240, 0.15)" },
      {
        opacity: 1,
        color: (index, target) => {
          const isHighlight = target.classList.contains("word-highlight");
          return isHighlight ? "#d4ff00" : "#f0f0f0";
        },
        stagger: 0.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          end: "bottom 30%",
          scrub: 1.2,
        },
      }
    );
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative px-6 md:px-16 py-32 md:py-48 flex flex-col justify-center border-b border-white/5 bg-[#050505] z-10"
    >
      <div className="flex items-center gap-4 mb-12">
        <div className="w-8 h-[1px] bg-white/20" />
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40">
          PHILOSOPHICAL BLUEPRINT
        </span>
      </div>

      <div className="max-w-5xl">
        <p
          ref={textRef}
          className="text-2xl sm:text-4xl md:text-5xl font-light leading-snug tracking-tight text-white/10"
        >
          {words.map((word, idx) => {
            const cleanWord = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
            const isHighlight = highlightWords.includes(cleanWord);
            return (
              <span
                key={idx}
                className={`manifesto-word inline-block mr-[0.25em] transition-all duration-300 ${
                  isHighlight ? "word-highlight font-medium" : ""
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>

      {/* Decorative mechanical indicator */}
      <div className="mt-16 font-mono text-[9px] text-white/20 select-none hidden md:block">
        [ SYSTEM_WEIGHT_VAL = 0.817 ] // PROGRESS_ACCELERATION = LOGARITHMIC
      </div>
    </section>
  );
}
