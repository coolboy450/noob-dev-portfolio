"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { projects, ui, type Project } from "@/lib/content";
import { useFinePointer, usePrefs, useReducedMotion } from "./Prefs";
import Reveal from "./Reveal";
import { SectionHead } from "./Sections";

function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateY = useTransform(sx, [0, 1], [-6, 6]);
  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const glow = useTransform(
    [glowX, glowY],
    ([gx, gy]) =>
      `radial-gradient(400px circle at ${gx} ${gy}, color-mix(in srgb, var(--accent) 10%, transparent), transparent 60%)`,
  );

  if (reduced || !fine) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={`group relative ${className ?? ""}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: glow,
        }}
      />
    </motion.div>
  );
}

function Thumb({ p, big }: { p: Project; big: boolean }) {
  const [broken, setBroken] = useState(false);
  if (p.image && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={p.image}
        alt={`${p.name} screenshot`}
        loading="lazy"
        onError={() => setBroken(true)}
        className={`w-full border-b border-line ${p.imageFit === "contain" ? "bg-bg object-contain" : "object-cover object-top"} ${big ? "aspect-[16/10]" : "aspect-[16/9]"}`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center border-b border-line bg-bg ${big ? "aspect-[16/10]" : "aspect-[16/9]"}`}
      style={{
        backgroundImage:
          "radial-gradient(color-mix(in srgb, var(--muted) 35%, transparent) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      {p.icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.icon} alt="" className="size-20 rounded-[12px]" />
      ) : (
        <span className="font-mono text-2xl text-muted">{p.name}</span>
      )}
    </div>
  );
}

function Card({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  const { t } = usePrefs();
  return (
    <Tilt className="h-full">
      <article className="card flex h-full flex-col overflow-hidden">
        <Thumb p={p} big={p.featured} />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={p.featured ? "text-2xl" : "text-xl"}>{p.name}</h3>
            {p.status && <span className="font-mono text-xs text-accent">{t(p.status)}</span>}
          </div>
          <p className="mt-2 text-muted">{t(p.tagline)}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t(ui.projects.stack)}>
            {p.stack.slice(0, p.featured ? 6 : 3).map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <button type="button" onClick={() => onOpen(p)} className="btn btn-ghost">
              {t(ui.projects.details)}
              <span className="sr-only">: {p.name}</span>
            </button>
            {p.live && (
              <a href={p.live} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                {t(ui.projects.live)} ↗<span className="sr-only">: {p.name}</span>
              </a>
            )}
            {p.code && (
              <a href={p.code} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                {t(ui.projects.code)} ↗<span className="sr-only">: {p.name}</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const { t } = usePrefs();
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && boxRef.current) {
        const f = boxRef.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm md:items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-b-none md:rounded-[20px]"
        initial={reduced ? false : { y: 32, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={reduced ? undefined : { y: 32, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <Thumb p={p} big />
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-muted">
                {p.year}
                {p.status && <span className="text-accent"> · {t(p.status)}</span>}
              </p>
              <h2 id="modal-title" className="mt-1 text-2xl md:text-3xl">
                {p.name}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-line text-muted hover:text-text"
              aria-label={t(ui.projects.close)}
            >
              ✕
            </button>
          </div>
          <p className="mt-4 text-muted">{t(p.description)}</p>

          <h3 className="mt-8 font-mono text-sm text-accent">{"// "}{t(ui.projects.highlights)}</h3>
          <ul className="mt-3 space-y-2">
            {p.highlights.map((h) => (
              <li key={h.en} className="flex gap-3">
                <span className="font-mono text-accent" aria-hidden="true">
                  &gt;
                </span>
                <span>{t(h)}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 font-mono text-sm text-accent">{"// "}{t(ui.projects.stack)}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {p.live && (
              <a href={p.live} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                {t(ui.projects.live)} ↗
              </a>
            )}
            {p.code && (
              <a href={p.code} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                {t(ui.projects.code)} ↗
              </a>
            )}
            {p.privateSource && <span className="font-mono text-xs text-muted">{"// "}{t(ui.projects.private)}</span>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = usePrefs();
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="wrap py-24" aria-labelledby="projects-title">
      <SectionHead
        id="projects-title"
        label={`${t(ui.projects.label)} (${projects.length})`}
        title={t(ui.projects.title)}
      />
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08} className="h-full">
            <Card p={p} onOpen={setOpen} />
          </Reveal>
        ))}
      </div>

      <h3 className="mt-16 mb-6 font-mono text-base text-muted">
        <span className="text-accent">{"//"}</span> {t(ui.projects.more)}
      </h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05} className="h-full">
            <Card p={p} onOpen={setOpen} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>{open && <Modal key={open.id} p={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
