import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutGrid() {
  const [timeUtc, setTimeUtc] = useState("");
  const [timeLocal, setTimeLocal] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Dynamic real-time UTC update clock
    const updateTime = () => {
      const now = new Date();
      setTimeUtc(now.toUTCString().slice(17, 25) + " UTC");
      setTimeLocal(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Initial load staggering reveals
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.querySelectorAll(".bento-item"),
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    }

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="px-6 md:px-16 py-32 border-b border-white/5 bg-[#050505] relative z-10"
    >
      <div className="flex justify-between items-end mb-16 flex-wrap gap-8">
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
            STUDIO ECOSYSTEM
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
            VOID ARCHITECTURE
          </h2>
        </div>
        <p className="max-w-xs text-sm text-white/40 leading-relaxed font-light">
          A collective mapping new digital geometries. We trade classical grids for fluid responsive coordinate spaces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bento Item 1: Core Principles */}
        <div className="bento-item md:col-span-2 border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 backdrop-blur-sm group cursor-none rounded-[16px]">
          <span className="font-mono text-[10px] text-white/30 tracking-widest">[ 01 / ABSOLUTE DESIGN ]</span>
          <div className="my-8">
            <h3 className="text-2xl font-bold uppercase text-white tracking-tight mb-4 group-hover:text-[#d4ff00] transition-colors">
              Crafted from mathematical truth
            </h3>
            <p className="text-sm text-white/50 leading-relaxed max-w-xl">
              We engineer layouts using custom fluid ratios rather than static pixels. Every interaction is evaluated for latency, frame budget, and natural velocity curve alignment to provide native desktop performance in the browser.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <span className="font-mono text-[9px] bg-white/5 text-white/60 px-3 py-1 border border-white/5 rounded-full uppercase tracking-wider">
              No Libraries Required
            </span>
            <span className="font-mono text-[9px] bg-white/5 text-white/60 px-3 py-1 border border-white/5 rounded-full uppercase tracking-wider">
              Zero Frame Latency
            </span>
            <span className="font-mono text-[9px] bg-[#d4ff00]/10 text-[#d4ff00] px-3 py-1 border border-[#d4ff00]/10 rounded-full uppercase tracking-wider">
              Native Physics
            </span>
          </div>
        </div>

        {/* Bento Item 2: Dynamic Live Clock Layer */}
        <div className="bento-item border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 backdrop-blur-sm cursor-none rounded-[16px]">
          <span className="font-mono text-[10px] text-white/30 tracking-widest">[ 02 / REALTIME SYNCHRONIZATION ]</span>
          <div className="my-6">
            <div className="font-mono text-3xl font-bold text-[#d4ff00] tracking-tight">{timeUtc}</div>
            <div className="font-mono text-lg text-white/60 mt-2">Local: {timeLocal}</div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase text-white mb-2">ACTIVE NODES</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              Serving highly interactive canvas architectures globally, synchronized live through server-side offsets.
            </p>
          </div>
        </div>

        {/* Bento Item 3: Coordinate Nodes map layout */}
        <div className="bento-item border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 backdrop-blur-sm cursor-none rounded-[16px]">
          <span className="font-mono text-[10px] text-white/30 tracking-widest">[ 03 / SPATIAL INTEGRATION ]</span>
          <div>
            <h3 className="text-xl font-bold uppercase text-white mb-6">PHYSICAL RECEPTORS</h3>
            <ul className="flex flex-col gap-3 font-mono text-xs text-white/50">
              <li className="flex justify-between border-b border-white/5 pb-2 hover:text-[#d4ff00] transition-colors">
                <span>NEW YORK</span>
                <span className="text-white/30">40.7128° N</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2 hover:text-[#d4ff00] transition-colors">
                <span>BERLIN</span>
                <span className="text-white/30">52.5200° N</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2 hover:text-[#d4ff00] transition-colors">
                <span>TOKYO</span>
                <span className="text-white/30">35.6762° N</span>
              </li>
              <li className="flex justify-between hover:text-[#d4ff00] transition-colors">
                <span>DECENTRALL</span>
                <span className="text-[#d4ff00]">ONLINE</span>
              </li>
            </ul>
          </div>
          <p className="text-[10px] text-white/30 leading-snug">
            *Dynamic routing directs user payloads with lower physical distance parameters.
          </p>
        </div>

        {/* Bento Item 4: Dynamic interactive team grid */}
        <div className="bento-item md:col-span-2 border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 backdrop-blur-sm group cursor-none rounded-[16px]">
          <span className="font-mono text-[10px] text-white/30 tracking-widest">[ 04 / CONVOLUTIONAL VALUE ]</span>
          <div className="my-8">
            <h3 className="text-2xl font-bold uppercase text-white tracking-tight mb-4 group-hover:text-[#d4ff00] transition-colors">
              Pure architectural aesthetics
            </h3>
            <p className="text-sm text-white/50 leading-relaxed max-w-xl">
              We treat software as premium art. No margins are left unadjusted; no interactions occur without purpose. We design custom web animations that synchronize spatial geometry with device hardware capabilities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/5">
            <div>
              <div className="text-lg font-bold text-white uppercase tracking-tight">STRICT</div>
              <div className="font-mono text-[9px] text-white/30 uppercase mt-1">AESTHETIC SEMANTICS</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white uppercase tracking-tight">FLUID</div>
              <div className="font-mono text-[9px] text-white/30 uppercase mt-1">VELOCITY FLOW</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white uppercase tracking-tight">ORGANIC</div>
              <div className="font-mono text-[9px] text-white/30 uppercase mt-1">RESPONSIVE LAWS</div>
            </div>
            <div>
              <div className="text-lg font-bold text-[#d4ff00] uppercase tracking-tight">VOID</div>
              <div className="font-mono text-[9px] text-[#d4ff00]/60 uppercase mt-1">THE ESSENTIALL TRUTH</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
