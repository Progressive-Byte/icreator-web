"use client";

import { useLocale, useT } from "@/components/i18n/LocaleProvider";
import { localizeHref } from "@/lib/i18n/config";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { darkButtonClass, eyebrowClass, greyButtonClass, h2Class } from "./primitives";

export type FaqItem = { question: string; answer: string };

function FaqIcon({ open, reduceMotion }: { open: boolean; reduceMotion: boolean | null }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
        open ? "bg-navy text-white" : "bg-[#f3f6f9] text-navy group-hover:bg-[#e9eef3]",
      )}
    >
      <span className="absolute h-[1.5px] w-3.5 rounded-full bg-current" />
      <motion.span
        className="absolute h-3.5 w-[1.5px] rounded-full bg-current"
        animate={{ scaleY: open ? 0 : 1, rotate: open ? 90 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT_EXPO }}
      />
    </span>
  );
}

export type FaqPanelProps = {
  faqs: FaqItem[];
  eyebrow?: string;
  /** Two heading lines: plain, then italic accent. */
  title?: [string, string];
  copy?: string;
  /** The WhatsApp button is hidden without it. */
  whatsappHref?: string;
  wechatHref?: string;
  id?: string;
  className?: string;
  /** "wide": 48px side margins (Services, How we work); "default": the 1250px content column. */
  layout?: "wide" | "default";
  /** Bottom padding on large screens; defaults to 56px for wide, 96px otherwise. */
  padBottom?: "sm" | "md" | "lg";
};

const padBottomClass = { sm: "lg:pb-14", md: "lg:pb-24", lg: "lg:pb-32" } as const;

/** Two-column FAQ: intro with WhatsApp/WeChat buttons on the left, accordion on the right. */
export function FaqPanel({
  faqs,
  eyebrow = "FAQ",
  title = ["Questions,", "answered."],
  copy = "Still unsure? Ask us on WhatsApp or WeChat. We reply within one working day.",
  whatsappHref,
  wechatHref = "/contact#direct-contact",
  id = "faq",
  className,
  layout = "default",
  padBottom = layout === "wide" ? "sm" : "md",
}: FaqPanelProps) {
  const t = useT();
  const locale = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const uid = useId();

  return (
    <section id={id} aria-label={t("Frequently asked questions")} className={cn("bg-white", className)}>
      <div
        className={cn(
          "mx-auto flex w-shell flex-col gap-12 px-2 pt-24 pb-20 sm:px-8 lg:flex-row lg:gap-24 lg:pt-32",
          layout === "wide"
            ? "lg:px-[max(48px,calc((100%_-_1344px)/2))]"
            : "lg:px-[max(72px,calc((100%_-_1296px)/2))]",
          padBottomClass[padBottom],
        )}
      >
        <Reveal offset={40} className="flex flex-col gap-6 lg:w-[420px] lg:shrink-0">
          <p className={cn(eyebrowClass, "text-ink-muted")}>{t(eyebrow)}</p>
          <h2 className={cn(h2Class, "text-navy")}>
            {t(title[0])}
            {title[1] ? (
              <>
                <br />
                <span className="italic text-[#0A8FE8]">{t(title[1])}</span>
              </>
            ) : null}
          </h2>
          {copy ? <p className="text-copy-lg font-light text-ink-soft">{t(copy)}</p> : null}
          <div className="flex flex-wrap gap-3 pt-2">
            {whatsappHref ? (
              <a href={whatsappHref} target="_blank" rel="noreferrer" className={darkButtonClass}>
                {t("Chat on WhatsApp")}
              </a>
            ) : null}
            <a href={localizeHref(wechatHref, locale)} className={greyButtonClass}>
              {t("WeChat")}
            </a>
          </div>
        </Reveal>

        <Reveal offset={40} delay={0.1} className="min-w-0 flex-1">
          <ul className="border-t border-navy/10">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `${uid}-panel-${index}`;
              const buttonId = `${uid}-button-${index}`;

              return (
                <li key={index} className="border-b border-navy/10 py-7">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group -mx-3 -my-2 flex w-[calc(100%+1.5rem)] items-center justify-between gap-6 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#f7f9fb]"
                    >
                      <span className="text-[18px] font-medium leading-[1.4] text-navy transition-colors duration-200 group-hover:text-[#0A8FE8] sm:text-[20px]">
                        {faq.question}
                      </span>
                      <FaqIcon open={isOpen} reduceMotion={reduceMotion} />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={
                          reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                        }
                        className="overflow-hidden"
                      >
                        <p className="max-w-[600px] pt-[14px] text-copy text-ink-soft">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
