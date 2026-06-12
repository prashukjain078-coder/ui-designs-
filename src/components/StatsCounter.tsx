import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS } from "../types";

gsap.registerPlugin(ScrollTrigger);

export default function StatsCounter() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const items = grid.querySelectorAll(".stat-item");

    items.forEach((item) => {
      const counterEl = item.querySelector(".stat-val");
      if (!counterEl) return;

      const targetVal = parseInt(counterEl.getAttribute("data-target") || "0", 10);

      // ScrollTrigger setup per metric node
      ScrollTrigger.create({
        trigger: item,
        start: "top 85%",
        once: true,
        onEnter: () => {
          // Dynamic text counter roll
          gsap.to({ value: 0 }, {
            value: targetVal,
            duration: 2.2,
            ease: "power2.out",
            onUpdate: function () {
              counterEl.textContent = Math.round(this.targets()[0].value).toString();
            },
          });

          // Soft opacity/translate on label elements
          const label = item.querySelector(".stat-label");
          if (label) {
            gsap.to(label, { opacity: 0.5, y: 0, duration: 0.8, delay: 0.3 });
          }
        },
      });
    });
  }, []);

  return (
    <section
      id="numbers"
      ref={gridRef}
      className="relative border-b border-white/5 bg-[#050505] overflow-hidden z-10"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5">
        {STATS.map((stat) => (
          <div
            key={stat.id}
            className="stat-item px-6 py-16 md:py-24 text-center flex flex-col items-center justify-center cursor-none hover:bg-white/[0.015] transition-colors duration-400 group"
          >
            <div className="flex items-baseline gap-1">
              <span
                className="stat-val text-5xl sm:text-7xl font-mono font-black text-white tracking-tighter"
                data-target={stat.target}
              >
                0
              </span>
              <span className="text-xl font-bold font-mono text-[#d4ff00] group-hover:animate-bounce">
                {stat.suffix}
              </span>
            </div>
            
            <div
              className="stat-label font-mono text-[9px] uppercase tracking-widest text-white/10 mt-4 transition-all duration-300 opacity-20 translate-y-3"
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
