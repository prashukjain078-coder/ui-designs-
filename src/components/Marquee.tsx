import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = track.querySelectorAll(".marquee-item");
    const itemWidth = items[0]?.getBoundingClientRect().width || 0;

    // We can animate standard x percent smoothly
    gsap.to(track, {
      x: -itemWidth - 40, // offset including space
      duration: 16,
      repeat: -1,
      ease: "none",
    });
  }, []);

  const wordList = [
    "ARTISTIC INTEGRITY",
    "COMPUTATIONAL BEAUTY",
    "PROCEDURAL CONSTALLATIONS",
    "IMMERSIVE INTERFACES",
    "VISUAL POETRY",
    "ZERO COMPROMISE",
  ];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/5 py-5 bg-[#050505]/40 backdrop-blur-md z-10">
      <div
        ref={trackRef}
        className="flex gap-10 whitespace-nowrap will-change-transform select-none"
      >
        {/* Render repeated copies to ensure a seamless looping visual scroll */}
        {Array.from({ length: 4 }).map((_, loopIdx) => (
          <div
            key={loopIdx}
            className="marquee-item flex items-center gap-10 text-xs font-mono tracking-[0.25em] text-white/40 uppercase shrink-0"
          >
            {wordList.map((word, wordIdx) => (
              <span key={wordIdx} className="flex items-center gap-10">
                {word}
                <span className="text-[#d4ff00] font-sans">⌁</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
