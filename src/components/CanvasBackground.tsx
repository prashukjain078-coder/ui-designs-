import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  depth: number; // 0 (far, slow) to 1 (close, fast)
  baseYOffset: number; // offset to shift on scroll
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  opacity: number;
}

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const activeRipplesRef = useRef<Ripple[]>([]);
  const scrollYRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    // Dynamic density
    const particleCount = W > 768 ? 90 : 35;
    const connectionDist = W > 768 ? 130 : 90;
    const repelRadius = W > 768 ? 150 : 100;
    const repelStrength = 0.5;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.6,
      opacity: Math.random() * 0.4 + 0.1,
      depth: Math.random() * 0.8 + 0.2, // used for 3D parallax layers
      baseYOffset: 0,
    }));

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    const handleClick = (e: MouseEvent) => {
      // Create ripple on click
      activeRipplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        r: 0,
        maxR: 150 + Math.random() * 80,
        opacity: 0.8,
      });

      // Spawn temporary burst particles
      for (let i = 0; i < 12; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: Math.random() * 1.2 + 0.5,
          opacity: 0.8,
          depth: 0.9, // faster parallax
          baseYOffset: 0,
        });

        // Keep total array size capped
        if (particles.length > particleCount + 40) {
          particles.splice(0, 1);
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("click", handleClick);

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      const mouse = mouseRef.current;
      const scrollY = scrollYRef.current;

      // 1. Draw Alive Void Center Breath Pulse Glow
      const time = Date.now();
      const breathe = Math.sin(time * 0.0012) * 0.4 + 0.6; // oscillates smoothly
      const glowScale = W > 1024 ? 0.7 : 0.9;
      const gradient = ctx.createRadialGradient(
        W / 2,
        H / 2,
        0,
        W / 2,
        H / 2,
        W * glowScale
      );
      gradient.addColorStop(0, `rgba(212, 255, 0, ${0.032 * breathe})`);
      gradient.addColorStop(0.5, `rgba(212, 255, 0, ${0.008 * breathe})`);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      // 2. Render and animate ripples
      activeRipplesRef.current.forEach((ripple, rIdx) => {
        ripple.r += 3.5;
        ripple.opacity -= 0.015;

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212, 255, 0, ${ripple.opacity * 0.18})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (ripple.opacity <= 0) {
          activeRipplesRef.current.splice(rIdx, 1);
        }
      });

      // 3. Update & Draw Particles
      particles.forEach((p, idx) => {
        // Apply continuous deceleration for extra spawned burst particles
        p.vx *= 0.95;
        p.vy *= 0.95;

        // Base float motion
        p.x += p.vx + (Math.sin(time * 0.0005 + idx) * 0.04);
        p.y += p.vy + 0.12; // slow fall rate

        // Proximity repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < repelRadius) {
          const force = (1 - dist / repelRadius) * repelStrength;
          p.x += (dx / (dist || 1)) * force * p.depth * 8;
          p.y += (dy / (dist || 1)) * force * p.depth * 8;
        }

        // Parallax scroll calculation: apply vertical offset based on scrollY and particle depth
        // Deep particles (low depth) move very little, High depth particles shift further
        const scrollParallax = scrollY * p.depth * 0.15;
        const renderY = (p.y - scrollParallax) % H;
        const adjustedY = renderY < 0 ? renderY + H : renderY;

        // Handle viewport borders wrapping
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y > H) p.y = 0;
        if (p.y < 0) p.y = H;

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, adjustedY, p.r * (1 + p.depth * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 255, 0, ${p.opacity * (p.depth + 0.2)})`;
        ctx.fill();

        // Sparse connection mapping
        for (let j = idx + 1; j < particles.length; j++) {
          const other = particles[j];
          const otherScrollParallax = scrollY * other.depth * 0.15;
          const otherOriginalY = (other.y - otherScrollParallax) % H;
          const otherRenderY = otherOriginalY < 0 ? otherOriginalY + H : otherOriginalY;

          const dx2 = p.x - other.x;
          const dy2 = adjustedY - otherRenderY;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          if (dist2 < connectionDist) {
            const alpha = (1 - dist2 / connectionDist) * 0.09 * Math.min(p.opacity, other.opacity);
            ctx.beginPath();
            ctx.moveTo(p.x, adjustedY);
            ctx.lineTo(other.x, otherRenderY);
            ctx.strokeStyle = `rgba(212, 255, 0, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw light trails linking viewport cursor to particles within close spacing
        const mouseDist = Math.sqrt((p.x - mouse.x) * (p.x - mouse.x) + (adjustedY - mouse.y) * (adjustedY - mouse.y));
        if (mouseDist < connectionDist * 1.6) {
          const alphaCursor = (1 - mouseDist / (connectionDist * 1.6)) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, adjustedY);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(212, 255, 0, ${alphaCursor})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="particle-canvas"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-[#050505]"
    />
  );
}
