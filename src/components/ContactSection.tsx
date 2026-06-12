import React, { useState, useRef } from "react";
import gsap from "gsap";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    setSubmitted(true);
    // Dynamic fade animations
    gsap.fromTo(
      ".submitted-toast",
      { opacity: 0, scale: 0.9, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power2.out" }
    );
  };

  const handleMouseMoveButton = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = triggerButtonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;

    gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: "power2.out" });
  };

  const handleMouseLeaveButton = () => {
    const btn = triggerButtonRef.current;
    if (!btn) return;
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" });
  };

  return (
    <section
      id="contact"
      className="px-6 md:px-16 pt-32 pb-16 bg-[#050505] relative z-10 overflow-hidden border-b border-white/5"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Call to arms text */}
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 block mb-4">
            INITIATE SYNCHRONICITY
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tighter leading-none mb-8">
            SHAPE<br />THE VOID<br />WITH US
          </h2>
          <p className="text-sm text-white/50 leading-relaxed font-light max-w-sm mb-12">
            Let's translate your tactical business metrics into unforgettable computational masterpieces. Ready to begin? Get in touch.
          </p>

          <div className="font-mono text-xs text-white/40 flex flex-col gap-3 select-none">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff00]" />
              SECURE_SERVER::hello@void.studio
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              PORT_ROUTING::+49 174 080808
            </span>
          </div>
        </div>

        {/* Minimal input grid contact form */}
        <div className="relative">
          {!submitted ? (
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
              {/* Name Input Row */}
              <div className="flex flex-col border-b border-white/10 focus-within:border-[#d4ff00] transition-colors duration-300 pb-3">
                <label className="font-mono text-[9px] text-white/30 uppercase tracking-[0.2em] mb-2">
                  01 / System Operator Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  placeholder="Insert operator tag..."
                  required
                  className="bg-transparent text-white text-base font-light placeholder-white/20 outline-none w-full cursor-none"
                />
              </div>

              {/* Email Input Row */}
              <div className="flex flex-col border-b border-white/10 focus-within:border-[#d4ff00] transition-colors duration-300 pb-3">
                <label className="font-mono text-[9px] text-white/30 uppercase tracking-[0.2em] mb-2">
                  02 / Routing Coordinate (Email)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  placeholder="Insert secure contact channel..."
                  required
                  className="bg-transparent text-white text-base font-light placeholder-white/20 outline-none w-full cursor-none"
                />
              </div>

              {/* Message TextArea Row */}
              <div className="flex flex-col border-b border-white/10 focus-within:border-[#d4ff00] transition-colors duration-300 pb-3">
                <label className="font-mono text-[9px] text-white/30 uppercase tracking-[0.2em] mb-2">
                  03 / Core Intent Signature (Message)
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder="Outline project parameters, metrics, or coordinates..."
                  rows={3}
                  className="bg-transparent text-white text-base font-light placeholder-white/20 outline-none w-full cursor-none resize-none"
                />
              </div>

              {/* Submit trigger button */}
              <div className="mt-6 flex justify-start">
                <button
                  type="submit"
                  ref={triggerButtonRef}
                  onMouseMove={handleMouseMoveButton}
                  onMouseLeave={handleMouseLeaveButton}
                  className="interactive-element px-10 py-5 bg-[#d4ff00] hover:bg-white text-black font-mono text-xs tracking-[0.2em] uppercase rounded-full transition-colors duration-300 cursor-none select-none"
                >
                  TRANSMIT SIGNAL
                </button>
              </div>
            </form>
          ) : (
            <div className="submitted-toast border border-[#d4ff00]/20 bg-[#d4ff00]/5 p-8 rounded-2xl flex flex-col items-center text-center gap-4">
              <span className="w-12 h-12 rounded-full border border-[#d4ff00] flex items-center justify-center text-[#d4ff00] text-lg font-bold">
                ✓
              </span>
              <h3 className="font-mono text-base text-white uppercase tracking-wider">
                TRANSMISSION COMPLETE
              </h3>
              <p className="text-xs text-white/50 leading-relaxed max-w-xs font-light">
                We have processed your signal. A VOID system operator will coordinate alignment procedures through your routing node shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: "", email: "", message: "" });
                }}
                className="font-mono text-[10px] text-[#d4ff00] underline uppercase tracking-widest mt-4 cursor-none"
              >
                Transmit fresh payload
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer layout inside same grid package */}
      <div className="max-w-5xl mx-auto border-t border-white/5 mt-32 pt-12 flex flex-col sm:flex-row justify-between items-center gap-6">
        <h3 className="font-mono text-base font-bold tracking-[0.2em] text-white">
          VOID::STUDIO
        </h3>

        <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element text-white/40 hover:text-[#d4ff00] transition-colors cursor-none"
          >
            Twitter
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element text-white/40 hover:text-[#d4ff00] transition-colors cursor-none"
          >
            Instagram
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element text-white/40 hover:text-[#d4ff00] transition-colors cursor-none"
          >
            Dribbble
          </a>
        </div>

        <span className="font-mono text-[9px] text-white/20 tracking-widest select-none">
          © 2026 VOID Studio — All coordinates protected.
        </span>
      </div>
    </section>
  );
}
