"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { DURATION, EASE_APPEAR, EASE_OUT_EXPO } from "@/lib/motion";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";

type NavLink = { href: string; label: string; external?: boolean };

const links: NavLink[] = [
  { href: "https://www.animationhk.com/", label: "Video", external: true },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname() ?? "";
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (link: NavLink) =>
    !link.external &&
    (link.href === pathname || (link.href !== "/" && pathname.startsWith(`${link.href}/`)));

  return (
    <header className="font-inter fixed inset-x-0 top-4 z-50 sm:top-6">
      <motion.div
        data-reveal
        initial={{ y: -150, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: DURATION.entrance, ease: EASE_APPEAR }}
        className="relative mx-auto flex h-[60px] w-shell items-center justify-between gap-3 rounded-[16px] border border-white/[0.07] bg-[#020C13]/60 pl-5 pr-3 backdrop-blur-xl sm:h-[68px] sm:pl-[20px] sm:pr-[10px]"
      >
        <Link href="/" aria-label={siteConfig.name} className="shrink-0">
          <Image
            src="/logo.svg"
            alt={siteConfig.name}
            width={163}
            height={20}
            priority
            className="h-[15px] w-auto min-[400px]:h-[18px] sm:h-5"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-[36.8px] text-[15px] font-medium leading-[1.4] text-[#eaeaea] xl:absolute xl:left-1/2 xl:ml-[4.7px] xl:flex xl:-translate-x-1/2"
        >
          {links.map((link) => {
            const active = isActive(link);
            const linkClassName = cn(
              "whitespace-nowrap transition-colors hover:text-accent",
              active && "text-accent",
            );

            if (link.external) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={linkClassName}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-7">
          <LanguageSwitch />
          <Link
            href="/contact"
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className:
                "h-10 w-auto whitespace-nowrap px-3 text-[13px] font-semibold min-[400px]:px-4 min-[400px]:text-sm sm:h-[46px] sm:w-[150px] sm:px-0 sm:text-[15px]",
            })}
          >
            Start a project
          </Link>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-10 items-center sm:-ml-4 justify-center rounded-full text-white transition-colors hover:bg-white/10 xl:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-2 w-shell rounded-[16px] border border-white/[0.07] bg-[#020C13]/90 p-3 backdrop-blur-xl xl:hidden"
          >
            <ul className="flex flex-col">
              {links.map((link) => {
                const active = isActive(link);
                const className = cn(
                  "block rounded-[10px] px-4 py-3 text-nav font-medium text-white transition-colors hover:bg-white/[0.06] hover:text-accent",
                  active && "text-accent",
                );
                return (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={className}
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={className}
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
