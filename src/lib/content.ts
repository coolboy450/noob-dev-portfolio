export type Lang = "en" | "th";
export type L = Record<Lang, string>;

export const site = {
  handle: "noob_dev",
  github: "https://github.com/coolboy450",
  githubUser: "coolboy450",
  mainSite: "https://coolboy450.github.io/",
  playlistId: "4Zl2NCoze1XztvAsCeKonk",
  // assembled at click time so the address is not sitting in the HTML for scrapers
  emailParts: ["panya6932", "gmail.com"] as const,
};

export const ui = {
  nav: {
    home: { en: "home", th: "หน้าแรก" },
    about: { en: "about", th: "เกี่ยวกับ" },
    skills: { en: "skills", th: "สกิล" },
    projects: { en: "projects", th: "ผลงาน" },
    contact: { en: "contact", th: "ติดต่อ" },
    devlog: { en: "devlog", th: "devlog" },
    terminal: { en: "Open terminal", th: "เปิดเทอร์มินัล" },
    theme: { en: "Toggle light / dark", th: "สลับโหมดสว่าง / มืด" },
    lang: { en: "เปลี่ยนเป็นภาษาไทย", th: "Switch to English" },
    soundOn: { en: "Turn sound on", th: "เปิดเสียง" },
    soundOff: { en: "Turn sound off", th: "ปิดเสียง" },
    music: { en: "music", th: "เพลง" },
    skip: { en: "Skip to projects", th: "ข้ามไปที่ผลงาน" },
  },
  hero: {
    hello: { en: "Hi, I'm noob_dev", th: "สวัสดีครับ ผม noob_dev" },
    findMe: { en: "find me", th: "ตามมาได้ที่" },
    drag: { en: "↑ grab the card and give it a swing", th: "↑ ลองจับบัตรแล้วเหวี่ยงดูสิ" },
    role: {
      en: "Full-stack developer · bots & automation",
      th: "Full-stack developer · สายบอทและ automation",
    },
    tagline: {
      en: "An indie developer who stays a beginner, forever.",
      th: "นักพัฒนาสาย indie ที่ยังเป็นมือใหม่ตลอดไป",
    },
    sub: {
      en: "I build Discord bots, web tools and small apps that real people use every day, from the database to the last pixel.",
      th: "สร้างบอท Discord เครื่องมือบนเว็บ และแอปเล็กๆ ที่มีคนใช้จริงทุกวัน ตั้งแต่ฐานข้อมูลยันพิกเซลสุดท้าย",
    },
    ctaProjects: { en: "See my work", th: "ดูผลงาน" },
    ctaContact: { en: "Get in touch", th: "ติดต่อ" },
    hint: {
      en: "psst — press ` to open the terminal",
      th: "กระซิบ: กดปุ่ม ` เพื่อเปิดเทอร์มินัล",
    },
  },
  about: {
    label: { en: "> about", th: "> about" },
    title: { en: "Still a beginner. On purpose.", th: "ยังเป็นมือใหม่ แบบตั้งใจ" },
    photoAlt: { en: "Portrait of noob_dev in a black suit", th: "รูปของ noob_dev ในชุดสูทสีดำ" },
    available: { en: "open to work", th: "พร้อมรับงาน" },
    body: [
      {
        en: "“noob” isn't a confession, it's a habit. Every project starts with something I don't know yet: a new API, a new runtime, a problem nobody wrote a tutorial for. I learn it by shipping it.",
        th: "คำว่า “noob” ไม่ได้แปลว่าไม่เก่ง แต่เป็นนิสัย ทุกโปรเจกต์เริ่มจากเรื่องที่ยังไม่รู้ ไม่ว่าจะ API ใหม่ runtime ใหม่ หรือปัญหาที่ยังไม่มีใครเขียนสอน แล้วเรียนรู้ด้วยการทำให้มันใช้งานได้จริง",
      },
      {
        en: "I care about the boring parts too: backups, health checks, permissions, bilingual text, and keeping secrets out of the repo. A tool only counts when someone else can rely on it.",
        th: "ใส่ใจเรื่องน่าเบื่อด้วย ทั้งระบบสำรองข้อมูล health check สิทธิ์การใช้งาน ข้อความสองภาษา และไม่ปล่อยความลับหลุดลง repo เพราะเครื่องมือจะนับว่าใช้ได้ ก็ต่อเมื่อคนอื่นไว้ใจมันได้",
      },
      {
        en: "Lately I run a small team of AI agents that design, build and review with me, and I'm the one who signs off.",
        th: "ช่วงนี้ทำงานกับทีม AI agent เล็กๆ ที่ช่วยออกแบบ เขียนโค้ด และตรวจงาน ส่วนผมเป็นคนกดผ่านคนสุดท้าย",
      },
    ],
    facts: [
      { k: { en: "projects shipped", th: "โปรเจกต์ที่ปล่อยแล้ว" }, v: "8+" },
      { k: { en: "lines in the biggest one", th: "บรรทัดในโปรเจกต์ใหญ่สุด" }, v: "18.8k" },
      { k: { en: "languages I ship in", th: "ภาษาที่ใช้จริง" }, v: "5" },
    ],
  },
  skills: {
    label: { en: "> skills", th: "> skills" },
    title: { en: "What I actually use", th: "เครื่องมือที่ใช้จริง" },
    note: {
      en: "// pulled from the projects below, not from a wishlist",
      th: "// ดึงมาจากโปรเจกต์ด้านล่าง ไม่ใช่รายการที่อยากเรียน",
    },
  },
  projects: {
    label: { en: "> projects", th: "> projects" },
    title: { en: "Things I've built", th: "สิ่งที่สร้างมา" },
    more: { en: "More projects", th: "โปรเจกต์อื่นๆ" },
    details: { en: "Details", th: "รายละเอียด" },
    live: { en: "Live", th: "เว็บจริง" },
    code: { en: "Code", th: "โค้ด" },
    close: { en: "Close", th: "ปิด" },
    highlights: { en: "Highlights", th: "จุดเด่น" },
    stack: { en: "Stack", th: "เทคโนโลยี" },
    private: { en: "source is private", th: "ซอร์สโค้ดเป็น private" },
  },
  music: {
    label: { en: "> music", th: "> music" },
    title1: { en: "A little music.", th: "เปิดเพลงนิดนึง" },
    title2: { en: "A lot of code.", th: "แล้วโค้ดยาวๆ" },
    body: {
      en: "The playlist that keeps me company while bots get built and bugs get squashed. Press play if you want to code along.",
      th: "เพลย์ลิสต์ที่อยู่เป็นเพื่อนตอนเขียนบอทและไล่แก้บั๊ก อยากโค้ดไปฟังไปด้วยกันก็กดเล่นได้เลย",
    },
    open: { en: "Open in Spotify", th: "เปิดใน Spotify" },
  },
  contact: {
    label: { en: "> contact", th: "> contact" },
    title: { en: "Let's build something", th: "มาสร้างอะไรด้วยกันไหม" },
    body: {
      en: "Open to full-stack roles, internships and interesting bot or automation work. Email is the fastest way to reach me.",
      th: "เปิดรับงาน full-stack ฝึกงาน และงานบอทหรือ automation ที่น่าสนใจ ทักทางอีเมลได้เลย ตอบไวสุด",
    },
    reveal: { en: "Show email", th: "แสดงอีเมล" },
    send: { en: "Send email", th: "ส่งอีเมล" },
    copy: { en: "Copy", th: "คัดลอก" },
    copied: { en: "Copied!", th: "คัดลอกแล้ว" },
    github: { en: "GitHub", th: "GitHub" },
    main: { en: "Devlog & main site", th: "Devlog และเว็บหลัก" },
  },
  footer: {
    line: {
      en: "noob_dev — still a beginner, thanks for stopping by",
      th: "noob_dev — ยังเป็นมือใหม่ ขอบคุณที่แวะมา",
    },
    built: { en: "Built with Next.js, deployed on Vercel", th: "ทำด้วย Next.js รันบน Vercel" },
  },
};

export type SkillGroup = { name: L; items: string[] };

export const skills: SkillGroup[] = [
  {
    name: { en: "Languages", th: "ภาษา" },
    items: ["JavaScript", "TypeScript", "Python", "C#", "Lua", "HTML / CSS"],
  },
  {
    name: { en: "Back end & data", th: "หลังบ้านและข้อมูล" },
    items: ["Node.js", "MongoDB / Mongoose", "Serverless (Vercel)", "Upstash Redis", "REST APIs", "OAuth"],
  },
  {
    name: { en: "Bots & automation", th: "บอทและ automation" },
    items: ["discord.js v14", "Slash commands", "Win32 hooks", "Scheduled backups", "Webhooks"],
  },
  {
    name: { en: "Front end & apps", th: "หน้าบ้านและแอป" },
    items: ["React / Next.js", "Tailwind CSS", "Canvas 2D", "Electron", "WinForms", "i18n (TH/EN)"],
  },
  {
    name: { en: "Ops & AI", th: "Ops และ AI" },
    items: ["Docker", "Render / Railway", "Vercel", "Git & GitHub", "Claude Code agents"],
  },
];

export type Project = {
  id: string;
  name: string;
  featured: boolean;
  year: string;
  tagline: L;
  description: L;
  highlights: L[];
  stack: string[];
  image?: string;
  imageFit?: "cover" | "contain";
  icon?: string;
  live?: string;
  code?: string;
  privateSource?: boolean;
  status?: L;
};

export const projects: Project[] = [
  {
    id: "football-bot",
    name: "Football League Discord Bot",
    featured: true,
    year: "2025–2026",
    tagline: {
      en: "A Discord bot that runs an entire football league.",
      th: "บอท Discord ที่ดูแลลีกฟุตบอลได้ทั้งลีก",
    },
    description: {
      en: "Teams, players, transfers, loans, free agency, fixtures, cups, contracts, suspensions, awards, an in-game economy and predictions, all run through slash commands, with role-based permissions from owner down to player. In production and on version 3.7.",
      th: "จัดการทีม นักเตะ ตลาดซื้อขาย ยืมตัว ฟรีเอเจนต์ ตารางแข่ง ถ้วย สัญญา โทษแบน รางวัล ระบบเศรษฐกิจ และทายผล ครบผ่าน slash command พร้อมระบบสิทธิ์ตั้งแต่เจ้าของจนถึงนักเตะ ใช้งานจริงอยู่ที่เวอร์ชัน 3.7",
    },
    highlights: [
      { en: "79 commands, ~18.8k lines of code", th: "79 คำสั่ง โค้ดราว 18.8k บรรทัด" },
      { en: "Generated image cards with @napi-rs/canvas", th: "สร้างการ์ดรูปภาพอัตโนมัติด้วย @napi-rs/canvas" },
      { en: "Weekly backups, restore and guild-migration tools", th: "สำรองข้อมูลทุกสัปดาห์ มีเครื่องมือกู้คืนและย้ายเซิร์ฟเวอร์" },
      { en: "Web admin panel, health checks, Thai/English i18n", th: "หน้าแอดมินบนเว็บ health check และรองรับไทย/อังกฤษ" },
    ],
    stack: ["Node.js", "discord.js", "MongoDB", "Canvas", "Docker", "Render"],
    image: "/projects/football-bot.png",
    imageFit: "contain",
    live: "https://football-league-bot-eu.onrender.com",
    privateSource: true,
    status: { en: "v3.7 · in production", th: "v3.7 · ใช้งานจริง" },
  },
  {
    id: "studio",
    name: "noob_dev Studio",
    featured: true,
    year: "2026",
    tagline: {
      en: "A pixel-art office where a team of AI agents works live.",
      th: "ออฟฟิศพิกเซลที่ทีม AI agent ทำงานกันสดๆ",
    },
    description: {
      en: "A team of Claude Code subagents (UI designer, frontend dev, graphic designer, brand reviewer) that share one brand guide, plus a local web app that shows them working in a pixel-art office. Every job goes draft → owner pick → build → review → owner approval.",
      th: "ทีม subagent ของ Claude Code (นักออกแบบ UI, frontend dev, นักออกแบบกราฟิก, ผู้ตรวจแบรนด์) ที่ใช้คู่มือแบรนด์ร่วมกัน พร้อมเว็บแอปที่แสดงทีมทำงานในออฟฟิศพิกเซล งานทุกชิ้นผ่านขั้นตอน ร่าง → เจ้าของเลือก → สร้าง → ตรวจ → เจ้าของอนุมัติ",
    },
    highlights: [
      { en: "Reviewer can send work back up to twice", th: "ผู้ตรวจส่งงานกลับแก้ได้สูงสุด 2 รอบ" },
      { en: "Token-budget tracking with automatic model switching", th: "ติดตามงบ token และสลับโมเดลอัตโนมัติเมื่องบใกล้หมด" },
      { en: "Zero-dependency Node server, vanilla front end", th: "เซิร์ฟเวอร์ Node ไม่มี dependency หน้าบ้าน vanilla JS" },
      { en: "systemd deploy + Discord publish webhook", th: "deploy ด้วย systemd และแจ้งผลผ่าน Discord webhook" },
    ],
    stack: ["Node.js", "Claude Code", "Vanilla JS", "systemd"],
    icon: "/projects/studio-icon.svg",
    code: "https://github.com/coolboy450/claude-agent",
    status: { en: "active", th: "พัฒนาอยู่" },
  },
  {
    id: "webcheck",
    name: "WebCheck",
    featured: true,
    year: "2026",
    tagline: {
      en: "A free website security scanner, in Thai.",
      th: "เครื่องมือสแกนความปลอดภัยเว็บไซต์ ฟรี ภาษาไทย",
    },
    description: {
      en: "Scans a site's TLS setup, DNS and email records, HTML, robots.txt, HTTP methods and known CVEs, then explains the results in plain Thai. Deep scans need proof of domain ownership through a DNS TXT record.",
      th: "สแกน TLS, DNS และเรคคอร์ดอีเมล, HTML, robots.txt, HTTP methods และ CVE ที่รู้จัก แล้วอธิบายผลเป็นภาษาไทยที่อ่านง่าย การสแกนเชิงลึกต้องยืนยันความเป็นเจ้าของโดเมนผ่าน DNS TXT ก่อน",
    },
    highlights: [
      { en: "Python serverless functions on Vercel", th: "Python serverless functions บน Vercel" },
      { en: "SSRF guard blocks private and internal hosts", th: "ป้องกัน SSRF ไม่ยอมสแกนโฮสต์ภายใน" },
      { en: "GitHub OAuth sign-in", th: "ล็อกอินด้วย GitHub OAuth" },
      { en: "Strict security headers on its own responses", th: "ตั้ง security headers ของตัวเองแบบเข้มงวด" },
    ],
    stack: ["Python", "Vercel", "OAuth", "DNS / TLS"],
    image: "/projects/webcheck.png",
    live: "https://webcheck-scanner-panya7.vercel.app",
    status: { en: "live", th: "ออนไลน์" },
  },
  {
    id: "thaisearch",
    name: "THAISearch",
    featured: true,
    year: "2026",
    tagline: {
      en: "A Thai-first search engine built on Wikimedia.",
      th: "เสิร์ชเอนจินที่ใส่ใจภาษาไทย ใช้ข้อมูลจาก Wikimedia",
    },
    description: {
      en: "Thai and English Wikipedia results with keyword highlighting, a knowledge panel, a Commons image grid with lightbox, in-page video, a Wiktionary dictionary, autocomplete, voice search and a built-in calculator. No API key needed.",
      th: "ค้นหา Wikipedia ไทยและอังกฤษพร้อมไฮไลต์คำค้น มี knowledge panel, แกลเลอรีรูปจาก Commons, เล่นวิดีโอในหน้า, พจนานุกรม Wiktionary, autocomplete, ค้นด้วยเสียง และเครื่องคิดเลข ไม่ต้องใช้ API key",
    },
    highlights: [
      { en: "~1.6k lines of vanilla JS, no framework", th: "vanilla JS ราว 1.6k บรรทัด ไม่ใช้เฟรมเวิร์ก" },
      { en: "Voice search with the Web Speech API", th: "ค้นด้วยเสียงผ่าน Web Speech API" },
      { en: "Expression calculator in the search box", th: "พิมพ์สมการในช่องค้นหาแล้วคำนวณให้" },
    ],
    stack: ["JavaScript", "Wikimedia API", "Node.js"],
    image: "/projects/thaisearch.png",
  },
  {
    id: "starlight",
    name: "Starlight Wizard",
    featured: false,
    year: "2026",
    tagline: {
      en: "A canvas browser game with saves and a leaderboard.",
      th: "เกมบนเบราว์เซอร์ด้วย canvas มีระบบเซฟและตารางอันดับ",
    },
    description: {
      en: "“จอมเวทย์แสงดาว”: collect stars, buy upgrades and staves, and push through levels. Cloud saves and rankings run on Vercel functions backed by Upstash Redis, with sound and Thai/English text.",
      th: "“จอมเวทย์แสงดาว” เก็บดาว ซื้ออัปเกรดและไม้เท้า แล้วผ่านด่านไปเรื่อยๆ เซฟเกมและตารางอันดับบนคลาวด์ทำงานบน Vercel functions กับ Upstash Redis มีเสียงและรองรับไทย/อังกฤษ",
    },
    highlights: [
      { en: "Canvas 2D rendering with audio", th: "เรนเดอร์ด้วย Canvas 2D พร้อมเสียง" },
      { en: "Auth, cloud save and rank APIs", th: "API สำหรับล็อกอิน เซฟ และจัดอันดับ" },
    ],
    stack: ["JavaScript", "Canvas", "Vercel", "Upstash Redis"],
    image: "/projects/starlight.png",
  },
  {
    id: "junk-cleaner",
    name: "Junk Cleaner",
    featured: false,
    year: "2026",
    tagline: {
      en: "A Thai Windows cleaner for PCs and Android phones.",
      th: "โปรแกรมล้างไฟล์ขยะบน Windows และมือถือ Android",
    },
    description: {
      en: "Cleans junk files on C:, runs a virus scan through Microsoft Defender, and cleans an Android phone over ADB. Ships as an installer.",
      th: "ล้างไฟล์ขยะในไดรฟ์ C: สแกนไวรัสผ่าน Microsoft Defender และล้างขยะในมือถือ Android ผ่าน ADB มีตัวติดตั้งให้",
    },
    highlights: [
      { en: "Electron app with an NSIS installer", th: "แอป Electron พร้อมตัวติดตั้ง NSIS" },
      { en: "Confirms before deleting anything", th: "ถามยืนยันก่อนลบทุกครั้ง" },
    ],
    stack: ["Electron", "Node.js", "ADB"],
    image: "/projects/junk-cleaner.png",
    status: { en: "v1.0", th: "v1.0" },
  },
  {
    id: "quicknote",
    name: "QuickNote Whiteboard",
    featured: false,
    year: "2026",
    tagline: {
      en: "A whiteboard that lets you write on top of PDFs.",
      th: "ไวท์บอร์ดที่เขียนทับไฟล์ PDF ได้",
    },
    description: {
      en: "A desktop whiteboard for quick sketches and notes that can open a PDF and draw straight on top of it. The one I use every day.",
      th: "ไวท์บอร์ดบนเดสก์ท็อปไว้จดและสเก็ตช์เร็วๆ เปิด PDF แล้วเขียนทับได้เลย เป็นตัวที่ผมใช้ทุกวัน",
    },
    highlights: [
      { en: "Electron app with installer", th: "แอป Electron พร้อมตัวติดตั้ง" },
      { en: "PDF annotation layer", th: "เลเยอร์เขียนทับ PDF" },
    ],
    stack: ["Electron", "Canvas", "PDF"],
    icon: "/projects/quicknote-icon.png",
    status: { en: "v1.3", th: "v1.3" },
  },
  {
    id: "macroapp",
    name: "MacroApp",
    featured: false,
    year: "2026",
    tagline: {
      en: "Record and replay mouse and keyboard macros on Windows.",
      th: "อัดแล้วเล่นซ้ำการใช้เมาส์และคีย์บอร์ดบน Windows",
    },
    description: {
      en: "Records mouse and keyboard input and plays it back, with an auto-clicker, hotkeys F6–F10, always-on-top and minimize-while-playing. One C# file, built with the compiler that ships with Windows.",
      th: "อัดการใช้เมาส์และคีย์บอร์ดแล้วเล่นซ้ำ มี auto-clicker, ปุ่มลัด F6–F10, อยู่บนสุดเสมอ และย่อหน้าต่างตอนเล่น เขียนด้วย C# ไฟล์เดียว คอมไพล์ด้วยตัวที่ติดมากับ Windows",
    },
    highlights: [
      { en: "Low-level Win32 hooks and SendInput", th: "ใช้ Win32 low-level hooks และ SendInput" },
      { en: "~1.1k lines, zero dependencies", th: "ราว 1.1k บรรทัด ไม่มี dependency" },
    ],
    stack: ["C#", "WinForms", "Win32"],
    icon: "/projects/macroapp-icon.ico",
  },
];
