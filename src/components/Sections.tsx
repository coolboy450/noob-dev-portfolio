"use client";

import { useState } from "react";
import { site, skills, ui } from "@/lib/content";
import { usePrefs } from "./Prefs";
import Reveal from "./Reveal";
import { Logo } from "./Nav";
import Portrait from "./Portrait";

export function SectionHead({ id, label, title, note }: { id: string; label: string; title: string; note?: string }) {
  return (
    <Reveal className="mb-12">
      <p className="label">{label}</p>
      <h2 id={id} className="text-gradient mt-2 text-3xl md:text-4xl">{title}</h2>
      {note && <p className="mt-2 font-mono text-sm text-muted">{note}</p>}
    </Reveal>
  );
}

export function About() {
  const { t } = usePrefs();
  return (
    <section id="about" className="wrap py-24" aria-labelledby="about-title">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Portrait alt={t(ui.about.photoAlt)} badge={t(ui.about.available)} />
        </Reveal>
        <div>
          <SectionHead id="about-title" label={t(ui.about.label)} title={t(ui.about.title)} />
          <Reveal className="-mt-4 space-y-4 text-lg text-muted">
            {ui.about.body.map((p, i) => (
              <p key={i}>{t(p)}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="mt-8 grid grid-cols-3 gap-3">
            {ui.about.facts.map((f) => (
              <div key={f.v} className="card p-4">
                <span className="block font-mono text-2xl font-semibold text-text">{f.v}</span>
                <span className="mt-1 block text-xs text-muted">{t(f.k)}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const { t } = usePrefs();
  return (
    <section id="skills" className="wrap py-24" aria-labelledby="skills-title">
      <SectionHead id="skills-title" label={t(ui.skills.label)} title={t(ui.skills.title)} note={t(ui.skills.note)} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.name.en} delay={i * 0.05} className="card p-6">
            <h3 className="font-mono text-base text-text">
              <span className="text-accent">{"//"}</span> {t(g.name)}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Music() {
  const { t, theme } = usePrefs();
  const url = `https://open.spotify.com/playlist/${site.playlistId}`;
  return (
    <section id="music" className="wrap py-24" aria-labelledby="music-title">
      <Reveal className="card grid items-center gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:p-12">
        <div>
          <p className="label">{t(ui.music.label)}</p>
          <h2 id="music-title" className="mt-2 text-3xl md:text-4xl">
            {t(ui.music.title1)}
            <br />
            <span className="text-gradient">{t(ui.music.title2)}</span>
          </h2>
          <p className="mt-4 max-w-md text-muted">{t(ui.music.body)}</p>
          <a href={url} className="btn btn-ghost mt-8" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">♪</span> {t(ui.music.open)} ↗
          </a>
        </div>
        <iframe
          title="Spotify playlist"
          src={`https://open.spotify.com/embed/playlist/${site.playlistId}?utm_source=generator${theme === "dark" ? "&theme=0" : ""}`}
          className="h-[352px] w-full rounded-[12px] border-0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </Reveal>
    </section>
  );
}

export function Contact() {
  const { t } = usePrefs();
  const [email, setEmail] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const reveal = () => setEmail(site.emailParts.join("@"));
  const copy = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="contact" className="wrap py-24" aria-labelledby="contact-title">
      <Reveal className="card mx-auto max-w-3xl p-8 text-center md:p-12">
        <p className="label">{t(ui.contact.label)}</p>
        <h2 id="contact-title" className="mt-2 text-3xl md:text-4xl">
          {t(ui.contact.title)}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">{t(ui.contact.body)}</p>

        <div className="mt-8 flex min-h-11 flex-wrap items-center justify-center gap-3" aria-live="polite">
          {email ? (
            <>
              <a href={`mailto:${email}`} className="btn btn-primary font-mono">
                {email}
              </a>
              <button type="button" onClick={copy} className="btn btn-ghost">
                {copied ? t(ui.contact.copied) : t(ui.contact.copy)}
              </button>
            </>
          ) : (
            <button type="button" onClick={reveal} className="btn btn-primary">
              {t(ui.contact.reveal)} →
            </button>
          )}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={site.github} className="btn btn-ghost font-mono">
            github.com/{site.githubUser} ↗
          </a>
          <a href={site.mainSite} className="btn btn-ghost">
            {t(ui.contact.main)} ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-col items-center justify-between gap-2 text-sm text-muted md:flex-row">
        <span className="flex items-center gap-2">
          <Logo /> <span>— {t(ui.footer.line).replace(/^noob_dev — /, "")}</span>
        </span>
        <span className="font-mono text-xs">
          {t(ui.footer.built)} · ↑↑↓↓←→←→BA
        </span>
      </div>
    </footer>
  );
}
