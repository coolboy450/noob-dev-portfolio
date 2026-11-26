"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, site, skills, type L } from "@/lib/content";
import { usePrefs, useReducedMotion } from "./Prefs";

type Line = { kind: "in" | "out" | "ok" | "err"; text: string };

const msg = {
  welcome: {
    en: "noob_dev shell v1.0 — type `help` to see what I can do.",
    th: "noob_dev shell v1.0 — พิมพ์ `help` เพื่อดูคำสั่งทั้งหมด",
  },
  help: {
    en: `available commands:
  whoami        who is this?
  projects      list my projects
  skills        what I work with
  contact       how to reach me
  theme         toggle light / dark
  lang          switch EN / TH
  sudo hire-me  you know you want to
  clear         clear the screen
  exit          close the terminal`,
    th: `คำสั่งที่ใช้ได้:
  whoami        นี่ใครกัน
  projects      รายชื่อผลงาน
  skills        เครื่องมือที่ใช้
  contact       ช่องทางติดต่อ
  theme         สลับโหมดสว่าง / มืด
  lang          สลับภาษา EN / TH
  sudo hire-me  ลองดูสิ
  clear         ล้างหน้าจอ
  exit          ปิดเทอร์มินัล`,
  },
  whoami: {
    en: "noob_dev — full-stack developer who builds bots, web tools and small apps.\nstill a beginner. on purpose.",
    th: "noob_dev — full-stack developer ที่ทำบอท เครื่องมือเว็บ และแอปเล็กๆ\nยังเป็นมือใหม่ แบบตั้งใจ",
  },
  contact: {
    en: "email   → press “Show email” in the contact section (bots can't, you can)\ngithub  → ",
    th: "อีเมล   → กดปุ่ม “แสดงอีเมล” ในส่วนติดต่อ (บอทกดไม่ได้ แต่คุณกดได้)\ngithub  → ",
  },
  hire: {
    en: "[sudo] password for recruiter: ********\naccess granted. scrolling you to the contact section… 🎉",
    th: "[sudo] password for recruiter: ********\nอนุมัติแล้ว กำลังพาไปที่ส่วนติดต่อ… 🎉",
  },
  sudo: {
    en: "nice try. the only sudo command here is `sudo hire-me`.",
    th: "เกือบแล้ว คำสั่ง sudo ที่ใช้ได้มีแค่ `sudo hire-me`",
  },
  theme: { en: "theme switched.", th: "สลับธีมแล้ว" },
  lang: { en: "language switched.", th: "สลับภาษาแล้ว" },
  unknown: {
    en: "command not found: {cmd} — try `help`",
    th: "ไม่รู้จักคำสั่ง: {cmd} — ลองพิมพ์ `help`",
  },
  rm: {
    en: "rm: permission denied. nice try though.",
    th: "rm: ไม่อนุญาต แต่ใจกล้าดีนะ",
  },
} satisfies Record<string, L>;

export default function Terminal() {
  const { t, lang, toggleLang, toggleTheme, terminalOpen, setTerminalOpen, burst, click } = usePrefs();
  const reduced = useReducedMotion();
  const [log, setLines] = useState<Line[] | null>(null);
  const lines: Line[] = log ?? [{ kind: "ok", text: t(msg.welcome) }];
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // backtick toggles, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable;
      if (e.key === "`" && (!typing || el === inputRef.current)) {
        e.preventDefault();
        setTerminalOpen(!terminalOpen);
      } else if (e.key === "Escape" && terminalOpen) {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [terminalOpen, setTerminalOpen]);

  useEffect(() => {
    if (terminalOpen) {
      opener.current = document.activeElement as HTMLElement | null;
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      opener.current?.focus?.();
    }
  }, [terminalOpen]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const out: Line[] = [{ kind: "in", text: cmd }];
    const say = (text: string, kind: Line["kind"] = "out") => out.push({ kind, text });
    const c = cmd.toLowerCase();

    if (!c) {
      // nothing
    } else if (c === "help" || c === "?") say(t(msg.help));
    else if (c === "whoami") say(t(msg.whoami));
    else if (c === "projects" || c === "ls" || c === "ls projects") {
      say(projects.map((p) => `${p.featured ? "★" : "·"} ${p.name.padEnd(28)} ${t(p.tagline)}`).join("\n"));
    } else if (c === "skills") {
      say(skills.map((g) => `// ${t(g.name)}\n   ${g.items.join(", ")}`).join("\n"));
    } else if (c === "contact") say(t(msg.contact) + site.github);
    else if (c === "theme") {
      toggleTheme();
      say(t(msg.theme), "ok");
    } else if (c === "lang") {
      toggleLang();
      say(lang === "en" ? msg.lang.th : msg.lang.en, "ok");
    } else if (c === "sudo hire-me" || c === "sudo hire me" || c === "hire-me") {
      say(t(msg.hire), "ok");
      burst();
      setTimeout(() => {
        setTerminalOpen(false);
        document.getElementById("contact")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }, 1400);
    } else if (c.startsWith("sudo")) say(t(msg.sudo), "err");
    else if (c.startsWith("rm ")) say(t(msg.rm), "err");
    else if (c === "clear" || c === "cls") {
      setLines([]);
      return;
    } else if (c === "exit" || c === "quit") {
      setTerminalOpen(false);
      return;
    } else say(t(msg.unknown).replace("{cmd}", cmd), "err");

    setLines((l) => [...(l ?? lines), ...out]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key.length === 1 || e.key === "Backspace") click("key");
    if (e.key === "Enter") {
      run(value);
      if (value.trim()) setHistory((h) => [value, ...h].slice(0, 30));
      setValue("");
      setHIdx(-1);
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      setHIdx(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(Math.max(i, -1));
      setValue(i < 0 ? "" : history[i]);
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label={lang === "th" ? "เทอร์มินัล noob_dev" : "noob_dev terminal"}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-3xl px-0 md:bottom-6 md:px-4"
          initial={reduced ? { opacity: 0 } : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { y: 40, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div className="overflow-hidden rounded-t-[12px] border border-line bg-surface shadow-[var(--shadow)] md:rounded-[12px]">
            <div className="flex items-center justify-between border-b border-line px-4 py-2">
              <span className="font-mono text-xs text-muted">~/noob_dev — zsh</span>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                className="flex size-11 items-center justify-center font-mono text-sm text-muted hover:text-text"
                aria-label={lang === "th" ? "ปิดเทอร์มินัล" : "Close terminal"}
              >
                ✕
              </button>
            </div>
            <div
              ref={bodyRef}
              className="h-72 overflow-y-auto p-4 font-mono text-sm leading-relaxed"
              onClick={() => inputRef.current?.focus()}
              aria-live="polite"
            >
              {lines.map((l, i) => (
                <pre
                  key={i}
                  className={`whitespace-pre-wrap break-words font-mono ${
                    l.kind === "in"
                      ? "text-text"
                      : l.kind === "ok"
                        ? "text-accent"
                        : l.kind === "err"
                          ? "text-error"
                          : "text-muted"
                  }`}
                >
                  {l.kind === "in" ? (
                    <>
                      <span className="text-accent">$</span> {l.text}
                    </>
                  ) : (
                    l.text
                  )}
                </pre>
              ))}
              <div className="flex items-center gap-2 rounded-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
                <span className="text-accent" aria-hidden="true">
                  $
                </span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value.replace(/`/g, ""))}
                  onKeyDown={onKeyDown}
                  className="min-h-11 flex-1 bg-transparent font-mono text-text caret-[var(--accent)] outline-none focus-visible:outline-none"
                  autoFocus
                  aria-label={lang === "th" ? "พิมพ์คำสั่ง" : "Terminal command"}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
