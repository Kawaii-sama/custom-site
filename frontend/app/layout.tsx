import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AI47Labs — Innovative AI solutions for a smarter world",
  description:
    "AI47Labs redesign concept — Persona Pilot, Yoda LMS, AI Tutor, Edu Assist and UPSC Evaluator, all in one AI suite.",
};

// Prevents the light/dark flash on first paint by reading the
// saved preference before React hydrates.
const themeInitScript = `
  (function () {
    try {
      var stored = localStorage.getItem('ai47-theme');
      var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      if (theme === 'dark') document.documentElement.classList.add('dark');
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-lavender-50 text-ink-700 dark:bg-ink-900 dark:text-ink-50 antialiased transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
