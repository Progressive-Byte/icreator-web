import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "cta";
type Size = "md" | "lg";

type StyleOptions = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

const base =
  "btn-fx inline-flex items-center justify-center gap-2 rounded-full font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "btn-glow bg-button-gradient text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:brightness-110",
  secondary: "border border-line-dark bg-white/[0.04] text-mist hover:border-accent/60 hover:text-white",
  ghost: "text-body hover:text-white",
  cta: "btn-glow bg-cta-gradient rounded-lg text-white shadow-[0_8px_12px_-6px_rgba(0,148,255,0.35)] hover:brightness-110",
};

/** Extra styling of the current Figma CTA button (white stroke + deeper glow). */
export const FIGMA_CTA_CLASS =
  "border border-white/[0.3] leading-none shadow-[0_8px_24px_-6px_rgba(0,148,255,0.35)]";

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-nav",
  lg: "h-12 px-7 text-nav",
};

export function buttonStyles({ variant = "primary", size = "md", className }: StyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions) {
  return <button className={buttonStyles({ variant, size, className })} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & StyleOptions) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />;
}
