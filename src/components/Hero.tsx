"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { site, ui } from "@/lib/content";
import { usePrefs, useReducedMotion } from "./Prefs";
import { CARD_PHOTO } from "./cardPhoto";

const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false, loading: () => null });

function useTyped(text: string, speed: number, start: boolean, instant: boolean) {
  // progress is keyed by text, so switching language restarts typing without a reset effect
  const [state, setState] = useState({ text, n: 0 });
  const n = instant ? text.length : state.text === text ? state.n : 0;
  useEffect(() => {
    if (instant || !start) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setState({ text, n: i });
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, start, instant]);
  return { out: text.slice(0, n), done: n >= text.length };
}

/** Flat stand-in for the 3D card when motion is reduced. */
function StaticCard() {
  const [photo, setPhoto] = useState(true);
  return (
    <div className="flex h-full flex-col items-center" aria-hidden="true">
      <div className="h-24 w-6 bg-accent" />
      <div className="h-5 w-12 rounded-sm bg-muted" />
      <div className="card w-64 overflow-hidden">
        <div className="flex justify-between bg-accent px-4 py-3 font-mono text-sm font-semibold text-accent-ink">
          <span>DEV PASS</span>
          <span>2026</span>
        </div>
        <div className="p-6 text-center">
          <div className="mx-auto flex aspect-square w-40 items-center justify-center overflow-hidden rounded-[12px] border-2 border-accent bg-bg font-mono text-6xl font-semibold">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={CARD_PHOTO} alt="" className="size-full object-cover object-[50%_15%]" onError={() => setPhoto(false)} />
            ) : (
              <span>
                n<span className="text-accent">_</span>
              </span>
            )}
          </div>
          <p className="mt-4 font-mono text-2xl font-semibold">
            noob<span className="text-accent">_</span>dev
          </p>
          <p className="text-sm text-muted">Full-stack developer</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang, click } = usePrefs();
  const reduced = useReducedMotion();
  const cmd = useTyped("whoami", 90, true, reduced);
  const tagline = t(ui.hero.tagline);
  const line = useTyped(tagline, lang === "th" ? 55 : 38, cmd.done, reduced);
  // hold the heavy 3D bundle until the browser is idle
  const [show3d, setShow3d] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setShow3d(true));
    else setTimeout(() => setShow3d(true), 300);
  }, [reduced]);

  return (
    <section
      id="top"
      className="wrap grid min-h-[calc(100svh-64px)] items-center gap-8 pt-8 pb-16 md:grid-cols-[1.1fr_1fr] md:pb-24"
      aria-labelledby="hero-title"
    >
      <div className="order-2 md:order-1">
        <p className="font-mono text-sm text-muted md:text-base" aria-hidden="true">
          <span className="text-accent">$</span> {cmd.out}
          {!cmd.done && <span className="cursor-blink ml-1" />}
        </p>
        <p className="mt-4 text-2xl font-bold md:text-3xl">{t(ui.hero.hello)}</p>
        <h1 id="hero-title" className="text-gradient mt-1 min-h-[2.6em] text-3xl md:text-5xl">
          <span className="sr-only">{tagline}</span>
          <span aria-hidden="true">
            {line.out}
            {cmd.done && <span className="cursor-blink ml-1" />}
          </span>
        </h1>
        <p className="mt-2 font-mono text-sm text-muted">
          <span className="text-accent">{"//"}</span> {t(ui.hero.role)}
        </p>
        <p className="mt-6 max-w-xl text-muted">{t(ui.hero.sub)}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            {t(ui.hero.ctaProjects)} →
          </a>
          <a href="#contact" className="btn btn-ghost">
            {t(ui.hero.ctaContact)}
          </a>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">{t(ui.hero.findMe)}</span>
          <a
            href={site.github}
            className="flex size-11 items-center justify-center rounded-sm border border-line text-muted hover:text-text"
            aria-label="GitHub"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.7 18 5 18 5c.6 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
            </svg>
          </a>
          <a
            href="#music"
            className="flex size-11 items-center justify-center rounded-sm border border-line text-muted hover:text-text"
            aria-label={t(ui.music.label)}
          >
            <span aria-hidden="true">♪</span>
          </a>
        </div>
        <p className="mt-8 hidden font-mono text-xs text-muted md:block">{t(ui.hero.hint)}</p>
      </div>

      <div className="relative order-1 h-[420px] md:order-2 md:h-[640px]">
        {reduced ? <StaticCard /> : show3d && <Lanyard onGrab={() => click("grab")} />}
        {!reduced && (
          <p className="pointer-events-none absolute bottom-2 left-0 right-0 text-center font-mono text-xs text-muted">
            {t(ui.hero.drag)}
          </p>
        )}
      </div>
    </section>
  );
}
