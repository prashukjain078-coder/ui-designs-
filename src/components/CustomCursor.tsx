import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const spiralRef = useRef<SVGSVGElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spiral = spiralRef.current;
    if (!dot || !ring) return;

    // Set initial custom coordinate layouts
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -999, y: -999 });

    const xToDot = gsap.quickTo(dot, "x", { duration: 0.05, ease: "none" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.05, ease: "none" });
    const xToRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      xToDot(e.clientX);
      yToDot(e.clientY);
      xToRing(e.clientX);
      yToRing(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.classList.contains("interactive-element")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);

    // Dynamic procedural orbit inside the follower ring
    let frameId: number;
    let angle = 0;
    const tick = () => {
      angle += isHovered ? 0.08 : 0.03;
      if (spiral) {
        spiral.style.transform = `rotate(${angle * 180 / Math.PI}deg)`;
      }
      frameId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(frameId);
    };
  }, [isHovered, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Tiny precise central core node */}
      <div
        id="cursor"
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#d4ff00] rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      />

      {/* Outer inertial follower ring with internal procedural DNA helix orbits */}
      <div
        id="cursor-follower"
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center transition-all duration-300 hidden md:flex"
        style={{
          width: isHovered ? "68px" : "38px",
          height: isHovered ? "68px" : "38px",
        }}
      >
        <div
          className={`absolute inset-0 rounded-full border transition-colors duration-300 ${
            isHovered ? "border-[#d4ff00] bg-white/5 scale-110" : "border-white/20 bg-transparent"
          }`}
        />

        {/* Dynamic rotating dual orbits */}
        <svg
          ref={spiralRef}
          className="w-full h-full opacity-60 text-[#d4ff00]"
          viewBox="0 0 100 100"
        >
          <path
            d="M 50,20 A 30,30 0 1 1 50,80 A 30,30 0 1 1 50,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="4,8"
          />
          <path
            d="M 50,30 A 20,20 0 1 0 50,70 A 20,20 0 1 0 50,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2,3"
            opacity="0.5"
          />
        </svg>
      </div>
    </>
  );
}
