import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { createMetadata } from "@/lib/seo";
import "../styles/globals.css";

// Self-hosted Inter Tight (variable, latin) so no request goes to Google Fonts,
// which is unreliable in mainland China.
const interTight = localFont({
  variable: "--font-inter-tight",
  src: [
    { path: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-tight-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

// Inter 3.19 (variable, latin subset) is the Inter the Figma frames are set in. Inter 4 has
// different quote/comma shapes and an optical-size axis that narrows large text, so it does
// not match the designs.
const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "./fonts/inter-3-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-3-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  themeColor: "#020c13",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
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
