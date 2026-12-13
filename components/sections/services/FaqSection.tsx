"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/content/services";
import { cn } from "@/lib/utils";

const whatsappHref = "https://wa.me/85200000000";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" aria-label="Frequently asked questions" className="bg-white pb-28 lg:pb-36">
      <div className="mx-auto grid w-[97%] max-w-[1200px] gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal offset={40}>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">FAQ</p>
          <h2 className="mt-4 text-[2.5rem] font-medium leading-[1.02] tracking-[-0.03em] text-ink sm:text-[3rem]">
            Questions,
            <br />
            <span className="italic text-[#0A8FE8]">answered.</span>
          </h2>
          <p className="mt-5 max-w-[330px] text-[14px] font-light leading-relaxed text-ink-muted">
            Still unsure? Ask us on WhatsApp or WeChat. We reply within one working day.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center rounded-lg bg-navy px-4 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
            <a
              href="#faq"
              className="inline-flex h-10 items-center rounded-lg border border-line px-4 text-[13px] font-medium text-ink transition-colors hover:bg-surface"
            >
              WeChat
            </a>
          </div>
        </Reveal>

        <Reveal offset={40} delay={0.1}>
          <ul className="divide-y divide-line border-t border-line">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <li key={faq.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-[14px] font-medium text-ink sm:text-[15px]">
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                          isOpen
                            ? "border-ink bg-ink text-white"
                            : "border-line text-ink-muted hover:border-ink hover:text-ink",
                        )}
                      >
                        {isOpen ? <Minus className="size-3" /> : <Plus className="size-3" />}
                      </span>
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
                        <p className="max-w-[560px] pb-6 pr-10 text-[13px] font-light leading-relaxed text-ink-muted">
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
