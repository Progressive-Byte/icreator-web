import localFont from "next/font/local";

// Self-hosted like the site fonts (no Google Fonts request; it is unreliable in mainland China).
// Only landing page 2's hero uses them.

/** DM Sans at optical size 14, the cut used for the hero subtitle in Figma. */
export const dmSans = localFont({
  src: "../../../app/fonts/dm-sans-latin-400-opsz14.woff2",
  weight: "400",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/** Fira Code (variable 300–700); the stat labels use weight 450 ("Retina"). */
export const firaCode = localFont({
  src: "../../../app/fonts/fira-code-latin-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});
