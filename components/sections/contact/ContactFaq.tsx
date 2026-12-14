"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { contactFaqs, whatsappHref } from "@/lib/content/contact";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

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

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" aria-label="Frequently asked questions" className="bg-white">
      <div className="mx-auto flex w-[calc(100%-2rem)] flex-col gap-12 px-2 pt-24 pb-20 sm:w-[calc(100%-3rem)] sm:px-8 lg:flex-row lg:gap-24 lg:px-[72px] lg:pt-32 lg:pb-24">
        <Reveal offset={40} className="flex flex-col gap-6 lg:w-[420px] lg:shrink-0">
          <p className="text-[12px] font-medium uppercase leading-none tracking-[0.16em] text-ink-muted">
            FAQ
          </p>
          <h2 className="text-[2.5rem] font-normal leading-none tracking-[-0.025em] text-navy sm:text-[3.25rem] lg:text-heading lg:tracking-[-0.025em]">
            Before
            <br />
            <span className="italic text-[#0A8FE8]">you send.</span>
          </h2>
          <p className="text-copy-lg font-light text-ink-soft">
            Still unsure? Ask us on WhatsApp or WeChat. We reply within one working day.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[46px] items-center justify-center rounded-lg bg-ink px-[22px] text-[15px] font-semibold leading-none text-white transition-colors hover:bg-[#0B1A26]"
            >
              Chat on WhatsApp
            </a>
            <a
              href="#direct-contact"
              className="inline-flex h-[46px] items-center justify-center rounded-full border border-ink/15 px-[22px] text-[15px] font-semibold leading-none text-ink transition-colors hover:border-ink/30"
            >
              WeChat
            </a>
          </div>
        </Reveal>

        <Reveal offset={40} delay={0.1} className="min-w-0 flex-1">
          <ul className="border-t border-navy/10">
            {contactFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `contact-faq-panel-${index}`;
              const buttonId = `contact-faq-button-${index}`;

              return (
                <li key={faq.question} className="border-b border-navy/10 py-7">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group -mx-3 flex w-full items-center justify-between gap-6 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#f7f9fb]"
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
