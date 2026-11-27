"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useFinePointer, useReducedMotion } from "./Prefs";

export const PORTRAIT = "/card/cutout.webp";

/** Cut-out photo over a soft green glow; leans a little toward the pointer. */
export default function Portrait({ alt, badge }: { alt: string; badge: string }) {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const live = !reduced && fine;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const photoX = useTransform(sx, (v) => v * 14);
  const photoY = useTransform(sy, (v) => v * 10);
  const glowX = useTransform(sx, (v) => v * -24);
  const glowY = useTransform(sy, (v) => v * -16);

  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-md"
      onPointerMove={(e) => {
        if (!live) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* glow + orbit ring behind the photo */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full"
        style={{
          x: live ? glowX : 0,
          y: live ? glowY : 0,
          background:
            "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent) 38%, transparent), color-mix(in srgb, var(--accent) 8%, transparent) 55%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-[14%] rounded-full border border-dashed"
        style={{ borderColor: "color-mix(in srgb, var(--accent) 35%, transparent)" }}
      />
      <motion.img
        src={PORTRAIT}
        alt={alt}
        loading="lazy"
        className="absolute inset-x-0 bottom-0 mx-auto h-full w-auto object-contain"
        style={{
          x: live ? photoX : 0,
          y: live ? photoY : 0,
          filter:
            "drop-shadow(0 0 1px color-mix(in srgb, var(--accent) 70%, transparent)) drop-shadow(0 12px 32px rgb(0 0 0 / 0.45))",
          maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
        }}
      />
      <span className="tag absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="text-accent">●</span> {badge}
      </span>
    </div>
  );
}
