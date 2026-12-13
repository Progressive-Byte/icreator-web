import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { createMetadata } from "@/lib/seo";
import "../styles/globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  themeColor: "#020c13",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} antialiased`} suppressHydrationWarning>
      <body
        className="flex min-h-dvh flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <noscript>
          <style>{`[data-reveal], [data-reveal] * { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style>
        </noscript>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
