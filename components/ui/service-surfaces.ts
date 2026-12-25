import type { CSSProperties } from "react";

/** Tone gradients for the dark service cards (shared by server and client components). */
export type ServiceTone =
  "blue" | "magenta" | "green" | "violet" | "orange" | "gold";

type ToneStops = {
  linear: [string, string];
  tailHex: string;
  tail: string;
  radial: string;
  deep: string;
};

const stops: Record<ServiceTone, ToneStops> = {
  blue: {
    linear: ["#19C8FF", "#1F5BFF"],
    tailHex: "#2A1FD6",
    tail: "rgba(42,31,214,0.5)",
    radial: "#1F5BFF",
    deep: "#120C6A",
  },
  magenta: {
    linear: ["#FF8A6B", "#E8216F"],
    tailHex: "#8A0B45",
    tail: "rgba(138,11,69,0.5)",
    radial: "#E8216F",
    deep: "#4A0628",
  },
  green: {
    linear: ["#C8FF6A", "#1FD3B0"],
    tailHex: "#06606E",
    tail: "rgba(6,96,110,0.5)",
    radial: "#1FD3B0",
    deep: "#03404A",
  },
  violet: {
    linear: ["#E07BFF", "#7A35FF"],
    tailHex: "#3A0FA8",
    tail: "rgba(58,15,168,0.5)",
    radial: "#7A35FF",
    deep: "#22087A",
  },
  orange: {
    linear: ["#FFD23A", "#FF6A1A"],
    tailHex: "#B3170A",
    tail: "rgba(179,23,10,0.5)",
    radial: "#FF6A1A",
    deep: "#7A1206",
  },
  gold: {
    linear: ["#FFF27A", "#FFB01A"],
    tailHex: "#8A4300",
    tail: "rgba(138,67,0,0.5)",
    radial: "#FFB01A",
    deep: "#7A3200",
  },
};

const rgba = (hex: string, alpha: number) => {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

export const serviceSurfaces: Record<ServiceTone, string> = Object.fromEntries(
  Object.entries(stops).map(([tone, s]) => [
    tone,
    [
      `radial-gradient(42% 55% at 2% -2%, ${rgba(s.deep, 0.75)} 0%, ${rgba(s.deep, 0.35)} 60%, ${rgba(s.deep, 0)} 100%)`,
      `radial-gradient(50% 60% at 12% 105%, ${rgba(s.radial, 0.75)} 0%, ${rgba(s.radial, 0)} 100%)`,
      `linear-gradient(90deg, ${s.linear[0]} 0%, ${s.linear[1]} 16%, ${s.tail} 42%, ${rgba(s.tailHex, 0)} 68%)`,
    ].join(", "),
  ]),
) as Record<ServiceTone, string>;

/** A soft light in the service's colour, rising from the bottom left of a photo card. */
export const toneGlow = (tone: ServiceTone) =>
  `radial-gradient(70% 90% at 0% 100%, ${rgba(stops[tone].radial, 0.55)} 0%, ${rgba(stops[tone].radial, 0)} 100%)`;

/**
 * The built-in glass objects are drawn on black, which "screen" removes. Uploaded pictures have
 * a transparent background, so they are shown as they are and keep their dark areas.
 */
export const artBlend = (src: string) => (src.startsWith("/images/") ? "mix-blend-screen" : "");

/** Background of dark gradient cards. */
export const DARK_RADIAL_LAYERS = [
  "radial-gradient(42% 55% at 2% -2%, rgba(18,12,106,0.4125) 0%, rgba(18,12,106,0.1925) 60%, rgba(18,12,106,0) 100%)",
  "radial-gradient(50% 60% at 12% 105%, rgba(31,91,255,0.4125) 0%, rgba(31,91,255,0) 100%)",
];

export type DarkSurfaceKind = "form" | "growth" | "radial" | "belief";

/** Inline style for the dark multi-layer cards (form, growth partnership, beliefs, situations). */
export function darkCardStyle(kind: DarkSurfaceKind = "form", strength = 0.55): CSSProperties {
  let linear = "";
  if (kind === "form") {
    linear = `linear-gradient(0deg, rgba(25,200,255,${strength}) 0%, rgba(31,91,255,${strength}) 16%, rgba(42,31,214,${strength / 2}) 42%, rgba(42,31,214,0) 68%)`;
  } else if (kind === "growth") {
    linear = `linear-gradient(90deg, rgba(25,200,255,${strength}) 0%, rgba(31,91,255,${strength}) 16%, rgba(42,31,214,${strength / 2}) 42%, rgba(42,31,214,0) 68%)`;
  } else if (kind === "belief") {
    linear = `linear-gradient(180deg, rgba(25,200,255,${0.35 * strength}) 0%, rgba(31,91,255,${0.36 * strength}) 16%, rgba(42,31,214,${0.18 * strength}) 42%, rgba(42,31,214,0) 68%)`;
  }
  const images = ["var(--noise-card)", ...DARK_RADIAL_LAYERS];
  const sizes = ["140px 140px", "100% 100%", "100% 100%"];
  const repeats = ["repeat", "no-repeat", "no-repeat"];
  if (linear) {
    images.push(linear);
    sizes.push("100% 100%");
    repeats.push("no-repeat");
  }
  return {
    backgroundColor: "#05070c",
    backgroundImage: images.join(", "),
    backgroundSize: sizes.join(", "),
    backgroundRepeat: repeats.join(", "),
  };
}
