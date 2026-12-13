"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { contactFaqs, whatsappHref } from "@/lib/content/contact";
import { cn } from "@/lib/utils";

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
              className="inline-flex h-[46px] items-center justify-center rounded-lg bg-navy px-[22px] text-[15px] font-semibold leading-none text-white transition-opacity hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
            <a
              href="#direct-contact"
              className="inline-flex h-[46px] items-center justify-center rounded-lg bg-[#f3f6f9] px-[22px] text-[15px] font-semibold leading-none text-navy transition-colors hover:bg-[#e6ebf0]"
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
                      className="flex w-full items-center justify-between gap-6 text-left"
                    >
                      <span className="text-[18px] font-medium leading-[1.4] text-navy sm:text-[20px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full text-[20px] leading-[1.4] transition-colors",
                          isOpen ? "bg-navy text-white" : "bg-[#f3f6f9] text-navy",
                        )}
                      >
                        {isOpen ? "–" : "+"}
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
