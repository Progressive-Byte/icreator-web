import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type ServiceGlow = "blue" | "sunset" | "violet" | "aqua" | "rose";

const glowColors: Record<ServiceGlow, string> = {
  blue: "var(--glow-blue)",
  sunset: "var(--glow-sunset)",
  violet: "var(--glow-violet)",
  aqua: "var(--glow-aqua)",
  rose: "var(--glow-rose)",
};

type ServiceCardProps = {
  title: string;
  description: string;
  meta: string;
  glow: ServiceGlow;
  className?: string;
};

export function ServiceCard({ title, description, meta, glow, className }: ServiceCardProps) {
  return (
    <article
      style={{ "--glow": glowColors[glow] } as CSSProperties}
      className={cn(
        "service-glow relative overflow-hidden rounded-card border border-line-dark bg-navy p-6 transition-colors duration-300 hover:border-white/25",
        className,
      )}
    >
      <div className="relative z-10">
        <h3 className="text-xl font-medium text-white">{title}</h3>
        <p className="mt-2 text-copy text-body">{description}</p>
        <p className="mt-6 text-eyebrow uppercase text-mist/60">{meta}</p>
      </div>
    </article>
  );
}
