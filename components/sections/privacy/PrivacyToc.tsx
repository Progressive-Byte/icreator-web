"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TocItem = { id: string; title: string };

/** Sticky "On this page" card that highlights the section in view. */
export function PrivacyToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const t = useT();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    for (const item of items) {
      const node = document.getElementById(item.id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label={t("On this page")}
      className="rounded-[14px] bg-[#f3f6f9] p-3 lg:sticky lg:top-[128px]"
    >
      <p className="px-3 pt-2 pb-3 text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-ink-muted">
        {t("On this page")}
      </p>
      <ol className="flex flex-col gap-1">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="relative">
              {isActive ? (
                <motion.span
                  layoutId="privacy-toc-active"
                  aria-hidden
                  className="absolute inset-0 rounded-[10px] bg-white shadow-[0_6px_16px_-10px_rgba(3,13,20,0.25)]"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.4 }}
                />
              ) : null}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative block rounded-[10px] px-3 py-2.5 text-[15px] leading-[1.4] transition-colors",
                  isActive ? "text-navy" : "text-ink-soft hover:text-navy",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
