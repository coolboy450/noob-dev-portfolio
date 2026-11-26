"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import type { L, Lang } from "@/lib/content";

type Theme = "dark" | "light";

type Prefs = {
  lang: Lang;
  theme: Theme;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: (s: L) => string;
  terminalOpen: boolean;
  setTerminalOpen: (o: boolean) => void;
  burst: () => void;
  burstKey: number;
  sound: boolean;
  toggleSound: () => void;
  click: (kind?: SoundKind) => void;
};

export type SoundKind = "tap" | "key" | "grab" | "pop" | "toggle";

// tiny synth, no audio files: each kind is one short oscillator blip
const BLIPS: Record<SoundKind, { f: number; to: number; d: number; type: OscillatorType; v: number }> = {
  tap: { f: 660, to: 880, d: 0.06, type: "square", v: 0.04 },
  key: { f: 1200, to: 900, d: 0.025, type: "square", v: 0.02 },
  grab: { f: 220, to: 440, d: 0.12, type: "triangle", v: 0.08 },
  pop: { f: 300, to: 1400, d: 0.35, type: "sawtooth", v: 0.05 },
  toggle: { f: 520, to: 1040, d: 0.1, type: "triangle", v: 0.06 },
};
let audio: AudioContext | null = null;
function blip(kind: SoundKind) {
  try {
    audio ??= new AudioContext();
    const b = BLIPS[kind];
    const o = audio.createOscillator();
    const g = audio.createGain();
    const now = audio.currentTime;
    o.type = b.type;
    o.frequency.setValueAtTime(b.f, now);
    o.frequency.exponentialRampToValueAtTime(b.to, now + b.d);
    g.gain.setValueAtTime(b.v, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + b.d);
    o.connect(g).connect(audio.destination);
    o.start(now);
    o.stop(now + b.d + 0.02);
  } catch {}
}

const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [sound, setSound] = useState(false);

  // the inline script in <head> already applied saved prefs to <html>; read them back once
  useEffect(() => {
    const root = document.documentElement;
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync with prefs applied before hydration */
    if (root.lang === "th") setLangState("th");
    if (root.dataset.theme === "light") setTheme("light");
    try {
      if (localStorage.getItem("sound") === "on") setSound(true);
    } catch {}
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  const toggleLang = useCallback(() => setLang(lang === "en" ? "th" : "en"), [lang, setLang]);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }, [theme]);

  const t = useCallback((s: L) => s[lang], [lang]);
  const click = useCallback((kind: SoundKind = "tap") => sound && blip(kind), [sound]);

  // every button / link press gets a soft tap while sound is on
  useEffect(() => {
    if (!sound) return;
    const on = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest?.("a,button")) blip("tap");
    };
    document.addEventListener("pointerdown", on);
    return () => document.removeEventListener("pointerdown", on);
  }, [sound]);
  const burst = useCallback(() => {
    setBurstKey((k) => k + 1);
    if (sound) blip("pop");
  }, [sound]);
  const toggleSound = useCallback(() => {
    const next = !sound;
    setSound(next);
    if (next) blip("toggle");
    try {
      localStorage.setItem("sound", next ? "on" : "off");
    } catch {}
  }, [sound]);

  return (
    <Ctx.Provider
      value={{ lang, theme, setLang, toggleLang, toggleTheme, t, terminalOpen, setTerminalOpen, burst, burstKey, sound, toggleSound, click }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePrefs outside PrefsProvider");
  return c;
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");
