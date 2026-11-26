"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ui, site } from "@/lib/content";
import { usePrefs, useReducedMotion } from "./Prefs";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-mono font-semibold ${className}`}>
      noob<span className="text-accent">_</span>dev
    </span>
  );
}

const SECTIONS = ["top", "about", "skills", "projects", "music", "contact"] as const;

/** Which section is in the middle of the viewport right now. */
function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Nav() {
  const { t, lang, toggleLang, theme, toggleTheme, setTerminalOpen, sound, toggleSound } = usePrefs();
  const reduced = useReducedMotion();
  const active = useActiveSection();
  const links = [
    ["top", ui.nav.home],
    ["about", ui.nav.about],
    ["projects", ui.nav.projects],
    ["music", ui.nav.music],
    ["contact", ui.nav.contact],
  ] as const;
  // skills sits between about and projects; light up "about" for it
  const current = active === "skills" ? "about" : active;

  const iconBtn =
    "flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-text";

  return (
    <header className="pointer-events-none sticky top-0 z-40 pt-4">
      <a
        href="#projects"
        className="btn btn-primary pointer-events-auto absolute left-4 top-2 -translate-y-24 focus:translate-y-0"
      >
        {t(ui.nav.skip)}
      </a>
      <nav className="wrap flex items-center justify-between gap-2" aria-label="Main">
        <a
          href="#top"
          className="glass pointer-events-auto flex h-12 items-center rounded-full px-5 text-base"
          aria-label="noob_dev home"
        >
          <Logo />
        </a>

        <ul className="glass pointer-events-auto hidden h-12 items-center gap-1 rounded-full p-1 text-sm md:flex">
          {links.map(([id, label]) => (
            <li key={id} className="relative">
              {current === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <a
                href={`#${id}`}
                aria-current={current === id ? "true" : undefined}
                className={`relative flex h-10 items-center rounded-full px-4 font-medium transition-colors ${
                  current === id ? "text-accent-ink" : "text-muted hover:text-text"
                }`}
              >
                {t(label)}
              </a>
            </li>
          ))}
          <li>
            <a href={site.mainSite} className="flex h-10 items-center rounded-full px-4 text-muted hover:text-text">
              {t(ui.nav.devlog)} ↗
            </a>
          </li>
        </ul>

        <div className="glass pointer-events-auto flex h-12 items-center gap-0.5 rounded-full px-1">
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className={`${iconBtn} font-mono text-sm hover:text-accent`}
            aria-label={t(ui.nav.terminal)}
            title={t(ui.nav.terminal)}
          >
            &gt;_
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className={iconBtn}
            aria-label={sound ? t(ui.nav.soundOff) : t(ui.nav.soundOn)}
            aria-pressed={sound}
            title={sound ? t(ui.nav.soundOff) : t(ui.nav.soundOn)}
          >
            {sound ? <SoundOnIcon /> : <SoundOffIcon />}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className={iconBtn}
            aria-label={t(ui.nav.theme)}
            title={t(ui.nav.theme)}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            className={`${iconBtn} font-mono text-sm font-semibold`}
            aria-label={t(ui.nav.lang)}
            title={t(ui.nav.lang)}
          >
            {lang === "en" ? "TH" : "EN"}
          </button>
        </div>
      </nav>
    </header>
  );
}

const svg = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function SunIcon() {
  return (
    <svg {...svg}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg {...svg}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}
function SoundOnIcon() {
  return (
    <svg {...svg}>
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
    </svg>
  );
}
function SoundOffIcon() {
  return (
    <svg {...svg}>
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="m22 9-6 6M16 9l6 6" />
    </svg>
  );
}
