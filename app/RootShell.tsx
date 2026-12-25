import localFont from "next/font/local";
import type { ReactNode } from "react";
import "../styles/globals.css";

// Self-hosted Inter Tight (variable, latin) so no request goes to Google Fonts,
// which is unreliable in mainland China. Chinese text uses the fonts of the visitor's device
// (see globals.css), so no large font files have to be downloaded.
const interTight = localFont({
  variable: "--font-inter-tight",
  src: [
    { path: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-tight-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  display: "swap",
});

// The seven marks ，。、；：！？ at the bottom left of their square, a few KB. The Traditional Chinese
// fonts of most devices centre them. Drawn by scripts/build-zh-punctuation.mjs.
const zhPunctuation = localFont({
  variable: "--font-zh-punctuation",
  src: [
    { path: "./fonts/zh-punctuation-300.ttf", weight: "300", style: "normal" },
    { path: "./fonts/zh-punctuation-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/zh-punctuation-700.ttf", weight: "700", style: "normal" },
  ],
  display: "swap",
  // English pages do not need it, so it is only fetched when Chinese text appears.
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+3001-3002, U+FF01, U+FF0C, U+FF1A-FF1B, U+FF1F" }],
});

/** The <html> document shared by the site and the admin, which have their own root layouts. */
export function RootShell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang} className={`${interTight.variable} ${zhPunctuation.variable} antialiased`} suppressHydrationWarning>
      <body
        className="flex min-h-dvh flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <noscript>
          <style>{`[data-reveal], [data-reveal] * { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
