"use client";

import { useEffect, useRef } from "react";
import { usePrefs, useReducedMotion } from "./Prefs";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/** Pixel fireworks. Fires on the Konami code or whenever burst() is called. */
export default function Fireworks() {
  const { burstKey, burst } = usePrefs();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        burst();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [burst]);

  useEffect(() => {
    if (!burstKey || reduced) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const css = getComputedStyle(document.documentElement);
    const colors = [css.getPropertyValue("--accent").trim(), css.getPropertyValue("--accent").trim(), css.getPropertyValue("--pop").trim()];
    const PX = 4;

    type S = { x: number; y: number; vx: number; vy: number; life: number; c: string };
    const sparks: S[] = [];
    for (let b = 0; b < 5; b++) {
      const cx = w * (0.2 + Math.random() * 0.6);
      const cy = h * (0.2 + Math.random() * 0.35);
      const delay = b * 14;
      for (let n = 0; n < 48; n++) {
        const a = (n / 48) * Math.PI * 2;
        const sp = 2 + Math.random() * 3;
        sparks.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1 + delay / 60, c: colors[n % 3] });
      }
    }

    let raf = 0;
    let frame = 0;
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const s of sparks) {
        if (s.life > 1) {
          s.life -= 1 / 60;
          continue;
        }
        if (s.life <= 0) continue;
        alive++;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.06;
        s.vx *= 0.985;
        s.life -= 0.012;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.c;
        // snap to a pixel grid so it reads as pixel art
        ctx.fillRect(Math.round(s.x / PX) * PX, Math.round(s.y / PX) * PX, PX, PX);
      }
      ctx.globalAlpha = 1;
      if (alive || frame < 120) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [burstKey, reduced]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]" />;
}
