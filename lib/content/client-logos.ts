import type { ClientLogo, ClientLogosContent } from "../../types";

/** Limits shared by the admin form and the API schema. */
export const logoLimits = { logos: 80, name: 80, src: 500 } as const;

/**
 * Default client logos for the "Who we serve" ticker, trimmed to their artwork from public/brand-logos
 * (raster-backed logos re-encoded as WebP). `aspect` is width / height of the trimmed artwork.
 */
export const clientLogos: ClientLogo[] = [
  { name: "NIO", src: "/images/clients/logos/brand-01.svg", aspect: 2.778 },
  { name: "Huawei", src: "/images/clients/logos/brand-02.svg", aspect: 0.975 },
  { name: "China Telecom", src: "/images/clients/logos/brand-03.svg", aspect: 3.442 },
  { name: "Starbucks", src: "/images/clients/logos/brand-04.svg", aspect: 1.149 },
  { name: "PepsiCo", src: "/images/clients/logos/brand-05.svg", aspect: 4.041 },
  { name: "Chow Tai Seng", src: "/images/clients/logos/brand-06.svg", aspect: 2.217 },
  { name: "Li-Ning", src: "/images/clients/logos/brand-07.svg", aspect: 2.042 },
  { name: "De'Longhi", src: "/images/clients/logos/brand-08.svg", aspect: 3.101 },
  { name: "Honor", src: "/images/clients/logos/brand-09.svg", aspect: 4.741 },
  { name: "Belle", src: "/images/clients/logos/brand-10.svg", aspect: 5.215 },
  { name: "OCT Happy Valley", src: "/images/clients/logos/brand-11.svg", aspect: 4.354 },
  { name: "Magnum", src: "/images/clients/logos/brand-12.webp", aspect: 1.119 },
  { name: "Aginode", src: "/images/clients/logos/brand-13.svg", aspect: 0.888 },
  { name: "MAP", src: "/images/clients/logos/brand-14.svg", aspect: 2.112 },
  { name: "Basson", src: "/images/clients/logos/brand-15.svg", aspect: 5.402 },
  { name: "EcoWater", src: "/images/clients/logos/brand-16.svg", aspect: 1.118 },
  { name: "Deli", src: "/images/clients/logos/brand-17.svg", aspect: 2.699 },
  { name: "TTWisdom", src: "/images/clients/logos/brand-18.webp", aspect: 2.113 },
  { name: "Ovoté", src: "/images/clients/logos/brand-19.svg", aspect: 0.725 },
  { name: "LTS", src: "/images/clients/logos/brand-20.webp", aspect: 2.608 },
  { name: "Naersi", src: "/images/clients/logos/brand-21.svg", aspect: 5.004 },
  { name: "Elsewhere", src: "/images/clients/logos/brand-22.svg", aspect: 6.803 },
  { name: "Wyze", src: "/images/clients/logos/brand-24.svg", aspect: 3.875 },
  { name: "Runda Medical", src: "/images/clients/logos/brand-25.webp", aspect: 2.819 },
  { name: "Soufflé", src: "/images/clients/logos/brand-26.svg", aspect: 3.778 },
  { name: "Barbapapa", src: "/images/clients/logos/brand-28.webp", aspect: 2.906 },
  { name: "ADUK airDefender", src: "/images/clients/logos/brand-29.webp", aspect: 2.507 },
  { name: "Unibuy", src: "/images/clients/logos/brand-30.svg", aspect: 2.714 },
  { name: "JinkoSolar", src: "/images/clients/logos/brand-31.svg", aspect: 2.835 },
  { name: "UseePay", src: "/images/clients/logos/brand-32.svg", aspect: 3.687 },
  { name: "Milk Quotient", src: "/images/clients/logos/brand-33.svg", aspect: 2.298 },
  { name: "BDMS", src: "/images/clients/logos/brand-34.svg", aspect: 1.962 },
  { name: "Renologist", src: "/images/clients/logos/brand-35.webp", aspect: 0.912 },
  { name: "FS China", src: "/images/clients/logos/brand-36.svg", aspect: 1.464 },
  { name: "Cameo China Durable", src: "/images/clients/logos/brand-37.svg", aspect: 4.408 },
  { name: "NemoVideo", src: "/images/clients/logos/brand-40.svg", aspect: 5.228 },
  { name: "X-Hub", src: "/images/clients/logos/brand-41.svg", aspect: 4.435 },
  { name: "MiraDay", src: "/images/clients/logos/brand-42.svg", aspect: 3.437 },
  { name: "So Good AI", src: "/images/clients/logos/brand-43.svg", aspect: 0.78 },
  { name: "Client", src: "/images/clients/logos/brand-44.svg", aspect: 1 },
  { name: "Nuctech", src: "/images/clients/logos/brand-45.svg", aspect: 8.382 },
  { name: "LittleSwan", src: "/images/clients/logos/brand-46.svg", aspect: 2.5 },
  { name: "TikTok", src: "/images/clients/logos/tiktok.webp", aspect: 1 },
  { name: "CuteBee", src: "/images/clients/logos/cutebee.svg", aspect: 3.042 },
];

/** The saved logos, or the defaults when none were ever saved. An emptied list stays empty. */
export function normalizeClientLogos(value: unknown): ClientLogosContent {
  const saved = (value as { logos?: unknown } | null | undefined)?.logos;
  if (!Array.isArray(saved)) return { logos: clientLogos.map((logo) => ({ ...logo })) };

  return {
    logos: saved.flatMap((item: Partial<ClientLogo> | null) => {
      if (typeof item?.src !== "string" || !item.src.trim()) return [];
      const aspect = typeof item.aspect === "number" && item.aspect > 0 ? item.aspect : 1;
      return [{ name: typeof item.name === "string" ? item.name : "", src: item.src.trim(), aspect }];
    }),
  };
}

/**
 * Splits the logos over up to four rows, so each row starts at a different brand and none shows
 * twice. Together the rows bring every brand past within seconds. Short lists use fewer rows.
 */
export function logoRows(logos: ClientLogo[]): ClientLogo[][] {
  const count = Math.min(4, Math.ceil(logos.length / 6));
  return Array.from({ length: count }, (_, row) =>
    logos.slice(
      Math.round((row * logos.length) / count),
      Math.round(((row + 1) * logos.length) / count),
    ),
  );
}
