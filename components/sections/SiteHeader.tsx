"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonStyles } from "@/components/ui/Button";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { DURATION, EASE_APPEAR } from "@/lib/motion";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";

type NavLink = { href: string; label: string; external?: boolean };

const links: NavLink[] = [
  { href: "https://www.animationhk.com/", label: "Video", external: true },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#how-we-work", label: "How we work" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-4 z-50 sm:top-6">
      <motion.div
        data-reveal
        initial={{ y: -150, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: DURATION.entrance, ease: EASE_APPEAR }}
        className="mx-auto flex h-[60px] w-[97%] items-center justify-between gap-4 rounded-[16px] border border-white/[0.07] bg-[#020C13]/60 pl-5 pr-3 backdrop-blur-xl sm:h-[82px] sm:rounded-[24px] sm:pl-6 sm:pr-4"
      >
        <Link href="/" aria-label={siteConfig.name} className="shrink-0">
          <Image
            src="/footer-logo.svg"
            alt={siteConfig.name}
            width={1200}
            height={148}
            priority
            className="h-[18px] w-auto sm:h-[19px]"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="relative hidden items-center gap-7 text-nav font-medium text-white xl:left-[68px] xl:flex xl:gap-10"
        >
          {links.map((link) => {
            const active =
              !link.external &&
              (link.href === pathname ||
                (link.href === "/work" && pathname.startsWith("/work/")));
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

        <div className="flex items-center gap-7">
          <LanguageSwitch />
          <Link
            href="/contact"
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className:
                "h-10 w-auto px-4 text-sm sm:h-[46px] sm:w-[150px] sm:px-0 sm:text-nav",
            })}
          >
            Start a project
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
