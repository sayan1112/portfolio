import { useEffect, useRef } from "react";
import { profile } from "../data/content.js";

// Interactive dotted-letter canvas: hundreds of points form the first
// letter of your name, drift with a gentle wave, scatter away from the
// pointer, then spring back home. A React version of the reference
// site's hand-rolled <canvas> hero — no animation library needed.
function useLetterPoints(canvasRef, letter) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let points = [];
    let stars = [];
    let raf = 0;
    const pointer = { x: -9999, y: -9999 };

    const buildPoints = () => {
      // Draw the letter off-screen, then sample its pixels on a grid.
      const off = document.createElement("canvas");
      const size = Math.min(width, height) * (width < 700 ? 0.95 : 0.78);
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      octx.fillStyle = "#fff";
      octx.font = `900 ${size * 0.92}px Archivo, system-ui, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(letter, size / 2, size / 2 + size * 0.04);
      const pixels = octx.getImageData(0, 0, size, size).data;

      const originX = width < 700 ? (width - size) / 2 : width - size - width * 0.03;
      const originY = (height - size) / 2;
      const step = Math.max(9 * dpr, size / 64);
      points = [];
      for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
          const alpha = pixels[(Math.floor(y) * Math.floor(size) + Math.floor(x)) * 4 + 3];
          if (alpha > 128) {
            points.push({
              homeX: originX + x,
              homeY: originY + y,
              x: originX + x + (Math.random() - 0.5) * 260 * dpr,
              y: originY + y + (Math.random() - 0.5) * 260 * dpr,
              vx: 0,
              vy: 0,
              phase: Math.random() * Math.PI * 2,
              lime: Math.random() < 0.08,
            });
          }
        }
      }
      stars = Array.from({ length: 130 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: (Math.random() * 1.3 + 0.4) * dpr,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
      buildPoints();
      if (reduceMotion) draw(0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const alpha = 0.16 + 0.3 * Math.abs(Math.sin(t / 1100 + star.phase));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 241, 234, ${alpha})`;
        ctx.fill();
      }

      const repelRadius = 110 * dpr;
      for (const p of points) {
        const waveX = Math.sin(t / 1400 + p.phase) * 2.2 * dpr;
        const waveY = Math.cos(t / 1700 + p.phase) * 2.2 * dpr;
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < repelRadius && dist > 0.01) {
          const force = ((repelRadius - dist) / repelRadius) * 2.4 * dpr;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        // Spring back home + damping = smooth, physical settle.
        p.vx += (p.homeX + waveX - p.x) * 0.045;
        p.vy += (p.homeY + waveY - p.y) * 0.045;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.7 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = p.lime
          ? "rgba(200, 241, 105, 0.95)"
          : "rgba(244, 241, 234, 0.82)";
        ctx.fill();
      }
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) * dpr;
      pointer.y = (e.clientY - rect.top) * dpr;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    if (!reduceMotion) raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [canvasRef, letter]);
}

export default function Hero() {
  const canvasRef = useRef(null);
  useLetterPoints(canvasRef, profile.name.charAt(0).toUpperCase());

  return (
    <section className="hero" id="top">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      <div className="hero-inner">
        <p className="eyebrow light hero-anim">
          {profile.role} · {profile.city}
        </p>
        <h1 className="hero-anim">
          HELLO, I’M {profile.name.toUpperCase()}
          <span className="hero-outline">PORTFOLIO.</span>
        </h1>
        <p className="hero-headline hero-anim">{profile.headline}</p>
        <p className="hero-sub hero-anim">{profile.subline}</p>
        <div className="hero-cta hero-anim">
          <a className="btn btn-lime" href="#work">
            See my work ↓
          </a>
          <a className="btn btn-ghost" href="#contact">
            Contact me
          </a>
        </div>
      </div>
      <a className="scroll-hint" href="#work" aria-label="Scroll to work">
        <span />
      </a>
    </section>
  );
}
