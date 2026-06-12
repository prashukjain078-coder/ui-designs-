import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "../types";

export default function TestimonialsLoop() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animId: number;
    let xOffset = 0;
    const speed = 0.5; // continuous scroll rate

    const renderLoop = () => {
      if (!isPaused) {
        xOffset -= speed;
        // Reset when half of track has scrolled past (since copy is duplicated)
        if (Math.abs(xOffset) >= track.scrollWidth / 2) {
          xOffset = 0;
        }
        track.style.transform = `translateX(${xOffset}px)`;
      }
      animId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  return (
    <section
      id="testimonials"
      className="py-32 border-b border-white/5 bg-[#050505] relative z-10 overflow-hidden"
    >
      <div className="px-6 md:px-16 mb-16">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
          SYSTEM RESONANCE
        </span>
        <h2 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-none">
          AUDIENCE FEEDBACK
        </h2>
      </div>

      {/* Infinite Horizontal Card Marquee track */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex gap-6 whitespace-nowrap will-change-transform py-4 pr-[15vw]"
        >
          {/* Double content array to allow a seamless seamless looping illusion */}
          {[...TESTIMONIALS, ...TESTIMONIALS].map((test, index) => (
            <div
              key={`${test.id}-${index}`}
              className="shrink-0 w-[85vw] sm:w-[420px] border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.015] p-8 rounded-[20px] transition-all duration-300 backdrop-blur-sm flex flex-col justify-between h-[280px] whitespace-normal select-none cursor-none"
            >
              <p className="text-sm sm:text-base text-white/60 leading-relaxed font-light italic">
                "{test.quote}"
              </p>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-6">
                <div className="w-9 h-9 rounded-full bg-[#d4ff00]/10 border border-[#d4ff00]/20 flex items-center justify-center font-mono text-xs text-[#d4ff00] font-bold">
                  {test.initials}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-tight leading-none">
                    {test.author}
                  </h4>
                  <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase block mt-1.5">
                    {test.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
