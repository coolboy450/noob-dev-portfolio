import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { PrefsProvider } from "@/components/Prefs";
import "./globals.css";

const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noob-dev-portfolio.vercel.app"),
  title: "noob_dev — full-stack developer, bots & automation",
  description:
    "Portfolio of noob_dev: an indie full-stack developer who builds Discord bots, web tools and small apps that real people use.",
  openGraph: {
    title: "noob_dev — portfolio",
    description: "Discord bots, web tools and small apps that real people use.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
  ],
};

// runs before paint so saved theme / language never flash
const prefsScript = `try{var d=document.documentElement,t=localStorage.getItem('theme'),l=localStorage.getItem('lang');if(t==='light')d.dataset.theme='light';if(l==='th')d.lang='th';}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${plexThai.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body>
        <PrefsProvider>{children}</PrefsProvider>
        <Analytics />
      </body>
    </html>
  );
}
