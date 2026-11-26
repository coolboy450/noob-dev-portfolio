"use client";

import { useEffect, useRef } from "react";
import { usePrefs, useReducedMotion } from "./Prefs";

/** Night sky: twinkling stars with slight mouse parallax, plus the odd shooting star. */
export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const { theme } = usePrefs();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const light = theme === "light";
    const cs = getComputedStyle(document.documentElement);
    const accent = cs.getPropertyValue("--accent").trim() || "#a3e635";
    const starColor = light ? "#5e6570" : "#e6edf3";
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    type Star = { x: number; y: number; r: number; depth: number; phase: number; speed: number; tint: boolean };
    type Meteor = { x: number; y: number; vx: number; vy: number; life: number; len: number };
    let stars: Star[] = [];
    const meteors: Meteor[] = [];
    let nextMeteor = 60;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 4500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? 1.6 : Math.random() * 1.1 + 0.3,
        depth: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.5,
        tint: Math.random() < 0.06,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      for (const s of stars) {
        const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(time * 0.001 * s.speed + s.phase);
        const px = s.x - mouse.x * 18 * s.depth;
        const py = s.y - mouse.y * 18 * s.depth;
        ctx.globalAlpha = tw * (light ? 0.35 : 0.85) * s.depth;
        ctx.fillStyle = s.tint ? accent : starColor;
        ctx.beginPath();
        ctx.arc(((px % w) + w) % w, ((py % h) + h) % h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) {
        if (--nextMeteor <= 0) {
          const speed = 9 + Math.random() * 6;
          const angle = Math.PI * (0.15 + Math.random() * 0.15);
          meteors.push({
            x: Math.random() * w * 0.9 + w * 0.2,
            y: Math.random() * h * 0.4 - 40,
            vx: -Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            len: 120 + Math.random() * 120,
          });
          nextMeteor = 140 + Math.random() * 260;
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= 0.012;
          if (m.life <= 0 || m.x < -300 || m.y > h + 300) {
            meteors.splice(i, 1);
            continue;
          }
          const k = m.len / Math.hypot(m.vx, m.vy);
          const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * k, m.y - m.vy * k);
          g.addColorStop(0, light ? "rgba(77,124,15,0.9)" : "rgba(230,237,243,0.95)");
          g.addColorStop(0.3, light ? "rgba(77,124,15,0.35)" : "rgba(163,230,53,0.45)");
          g.addColorStop(1, "transparent");
          ctx.globalAlpha = Math.min(1, m.life * 1.5);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * k, m.y - m.vy * k);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.tx = e.clientX / w - 0.5;
      mouse.ty = e.clientY / h - 0.5;
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(loop);
    };
    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };

    resize();
    if (reduced) draw(0);
    else raf = requestAnimationFrame(loop);

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced, theme]);

  return (
    <>
      {/* soft glow behind the hero, like a nebula */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 10%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 70%), radial-gradient(50% 40% at 10% 90%, color-mix(in srgb, var(--pop) 5%, transparent), transparent 70%)",
        }}
      />
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />
    </>
  );
}
