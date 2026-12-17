"use client";

import { AlertCircle, Check, Loader2, Mail, Send } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { FIGMA_CTA_CLASS, buttonStyles } from "@/components/ui/Button";
import { ApiError, sendContactMessage } from "@/lib/api";
import {
  contactIntents,
  contactServiceOptions,
  contactTimeframes,
  type ContactIntent,
} from "@/lib/content/contact";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string };

type Submission = {
  name: string;
  email: string;
  service: string;
  timeframe?: string;
  intent: string;
  reference: string;
};

const fieldBase =
  "h-[52px] w-full rounded-[10px] border border-white/[0.12] bg-white/[0.04] px-4 text-[16px] leading-[1.5] text-white transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-white/50 hover:border-white/25 hover:bg-white/[0.05] focus:border-accent/70 focus:bg-white/[0.06] focus:ring-2 focus:ring-accent/15 focus:outline-none";

const labelClass = "text-[14px] font-medium leading-[20px] text-mist";

function Field({
  label,
  htmlFor,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}

function SelectField({
  id,
  name,
  value,
  placeholder,
  options,
  onChange,
  required,
}: {
  id: string;
  name: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
  required?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const items = required ? options : ["", ...options];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    document
      .getElementById(`${id}-option-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex, id]);

  function openList() {
    const selected = items.indexOf(value);
    setActiveIndex(selected < 0 ? 0 : selected);
    setOpen(true);
  }

  function choose(next: string) {
    onChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openList();
        return;
      }
      setActiveIndex((index) => {
        const step = event.key === "ArrowDown" ? 1 : -1;
        return (index + step + items.length) % items.length;
      });
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      if (!open) return;
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : items.length - 1);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) {
        openList();
      } else {
        choose(items[activeIndex] ?? "");
      }
      return;
    }

    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className="group relative"
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className={cn(
          fieldBase,
          "flex cursor-pointer items-center pr-10 text-left",
          !value && "text-white/50",
          open && "border-accent/70 bg-white/[0.06] ring-2 ring-accent/15",
        )}
      >
        <span className="truncate">{value || placeholder}</span>
      </button>

      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute right-4 top-1/2 h-[5px] w-[10px] -translate-y-1/2 transition-transform duration-200",
          open && "rotate-180",
        )}
      >
        <span className="absolute inset-[-16%_-8%]">
          <Image src="/images/contact/chevron.svg" alt="" fill />
        </span>
      </span>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={`${id}-listbox`}
            role="listbox"
            data-lenis-prevent
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT_EXPO }}
            onWheel={(event) => event.stopPropagation()}
            className="absolute top-[calc(100%+8px)] right-0 left-0 z-30 max-h-[240px] origin-top overflow-y-auto overscroll-contain rounded-[12px] border border-white/[0.16] bg-[linear-gradient(180deg,rgba(12,42,84,0.96)_0%,rgba(5,17,34,0.98)_100%)] p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-[20px] [scrollbar-color:rgba(255,255,255,0.22)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb:hover]:bg-white/35 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"
          >
            {items.map((item, index) => {
              const selected = item === value;
              const active = index === activeIndex;

              return (
                <li
                  key={item || placeholder}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(item)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-[8px] px-3 py-2.5 text-left text-[15px] leading-[1.35] transition-colors duration-150",
                    active ? "bg-white/[0.08] text-white" : "text-mist/85",
                    selected &&
                      "bg-[linear-gradient(90deg,rgba(25,200,255,0.2)_0%,rgba(31,91,255,0.16)_100%)] text-white ring-1 ring-accent/25 ring-inset",
                    !item && !selected && "text-white/50",
                  )}
                >
                  <Check
                    size={15}
                    strokeWidth={2.2}
                    aria-hidden
                    className={cn("shrink-0 text-accent", selected ? "opacity-100" : "opacity-0")}
                  />
                  <span className="truncate">{item || placeholder}</span>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <dt className="text-white/45">{label}</dt>
      <dd className={cn("text-right text-white/90", mono && "font-mono tracking-[0.08em]")}>
        {value}
      </dd>
    </div>
  );
}

type ContactFormProps = {
  /** "full" is the contact page form; "consult" is the shorter Book-a-consult form. */
  variant?: "full" | "consult";
  defaultService?: string;
  submitLabel?: string;
  /** Sent as the enquiry type when the intent picker is hidden. */
  consultIntent?: string;
  className?: string;
};

export function ContactForm({
  variant = "full",
  defaultService = "",
  submitLabel = "Send enquiry",
  consultIntent = "Consultation",
  className,
}: ContactFormProps = {}) {
  const id = useId();
  const isConsult = variant === "consult";
  const reduceMotion = useReducedMotion();
  const nameRef = useRef<HTMLInputElement>(null);
  const [pickedIntent, setIntent] = useState<ContactIntent>("New project");
  const intent: string = isConsult ? consultIntent : pickedIntent;
  const [service, setService] = useState(defaultService);
  const [timeframe, setTimeframe] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [shouldFocus, setShouldFocus] = useState(false);

  const sending = status.state === "sending";
  const sent = status.state === "sent" && submission ? submission : null;
  const motionDuration = reduceMotion ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT_EXPO };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sending) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const name = text("name");
    const email = text("email");
    const message = text("message");

    if (!service) {
      document.getElementById(`${id}-service`)?.focus();
      setStatus({ state: "error", message: "Please choose a service." });
      return;
    }

    setStatus({ state: "sending" });

    try {
      const result = await sendContactMessage({
        intent,
        name,
        company: text("company") || undefined,
        email,
        phone: text("phone") || undefined,
        service,
        timeframe: timeframe || undefined,
        message,
      });

      setSubmission({
        name,
        email,
        service,
        timeframe: timeframe || undefined,
        intent,
        reference: result.id.slice(-6).toUpperCase(),
      });
      form.reset();
      setService(defaultService);
      setTimeframe("");
      setStatus({ state: "sent" });
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof ApiError
            ? error.message
            : "We could not send your enquiry. Please try again or email us directly.",
      });
    }
  }

  function resetForm() {
    setSubmission(null);
    setStatus({ state: "idle" });
    setShouldFocus(true);
  }

  const firstName = sent?.name.split(" ")[0] || sent?.name;

  return (
    <motion.form
      layout
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-title`}
      transition={reduceMotion ? { layout: { duration: 0 } } : { layout: { duration: 0.4, ease: EASE_OUT_EXPO } }}
      className={cn(
        "relative flex min-w-0 flex-1 flex-col gap-5 overflow-hidden rounded-[24px] border border-white/[0.12] bg-white/[0.04] p-6 backdrop-blur-[12px] transition-colors duration-300 hover:border-white/[0.18] sm:p-10",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute left-[40px] top-[-1px] h-px w-[220px] bg-[linear-gradient(90deg,rgba(1,156,254,0)_0%,#019cfe_50%,rgba(1,156,254,0)_100%)]"
      />

      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="success"
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={motionDuration}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-5">
              <motion.span
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", bounce: 0.4, duration: 0.55 }
                }
                className="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30"
              >
                <Check size={24} strokeWidth={2.4} />
              </motion.span>

              <div className="flex flex-col gap-2">
                <p className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-accent">
                  Enquiry received
                </p>
                <h2
                  id={`${id}-title`}
                  className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-white sm:text-[28px]"
                >
                  Thanks, {firstName}. We&rsquo;re on it.
                </h2>
                <p className="max-w-[440px] text-[15px] font-light leading-[1.6] text-body">
                  A project lead will reply within one working day to{" "}
                  <span className="text-white">{sent.email}</span>.
                </p>
              </div>
            </div>

            <dl className="divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.1] bg-white/[0.03] text-[13px]">
              <SummaryRow label="Service" value={sent.service} />
              {sent.timeframe ? <SummaryRow label="Start" value={sent.timeframe} /> : null}
              <SummaryRow label="Enquiry type" value={sent.intent} />
              <SummaryRow label="Reference" value={sent.reference} mono />
            </dl>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={resetForm}
                className={buttonStyles({
                  variant: "cta",
                  size: "md",
                  className: "h-[46px] px-[22px] text-nav",
                })}
              >
                Send another enquiry
              </button>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent transition-colors hover:text-white"
              >
                <Mail size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                Email us directly
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={motionDuration}
            onAnimationComplete={() => {
              if (shouldFocus) {
                nameRef.current?.focus();
                setShouldFocus(false);
              }
            }}
            className="flex flex-col gap-5"
          >
            <h2
              id={`${id}-title`}
              className={cn(
                "text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-white sm:text-[28px]",
                isConsult && "sr-only",
              )}
            >
              {isConsult ? "Book a consultation" : "Tell us about your project"}
            </h2>

            {isConsult ? null : (
            <fieldset className="flex flex-col gap-3">
              <legend className={cn(labelClass, "mb-3")}>What is this about?</legend>
              <div className="flex flex-wrap gap-2">
                {contactIntents.map((option) => {
                  const selected = option === intent;

                  return (
                    <label
                      key={option}
                      className={cn(
                        "relative inline-flex cursor-pointer items-center rounded-full border px-4 py-[9px] text-[14px] font-medium leading-[1.45] text-white transition-all duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent active:scale-[0.98]",
                        selected
                          ? "border-transparent bg-[linear-gradient(90deg,var(--accent-soft)_0%,var(--accent-strong)_100%)] shadow-[0_6px_20px_-12px_rgba(1,162,255,0.8)]"
                          : "border-white/[0.16] bg-white/[0.04] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.06]",
                      )}
                    >
                      <input
                        type="radio"
                        name="intent"
                        value={option}
                        checked={selected}
                        onChange={() => setIntent(option)}
                        className="sr-only"
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            )}

            <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
              <Field label="Your name" htmlFor={`${id}-name`}>
                <input
                  ref={nameRef}
                  id={`${id}-name`}
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="e.g. Chan Tai Man"
                  className={fieldBase}
                />
              </Field>
              <Field label="Company" htmlFor={`${id}-company`}>
                <input
                  id={`${id}-company`}
                  name="company"
                  autoComplete="organization"
                  maxLength={120}
                  placeholder="Company name"
                  className={fieldBase}
                />
              </Field>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
              <Field label="Work email" htmlFor={`${id}-email`}>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="name@company.com"
                  className={fieldBase}
                  // Email-helper extensions (e.g. Temp Mail) inject a style and data attribute
                  // into email fields before React hydrates; ignore that attribute mismatch.
                  suppressHydrationWarning
                />
              </Field>
              <Field label="Phone or WhatsApp (optional)" htmlFor={`${id}-phone`}>
                <input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  placeholder="Country code + number"
                  className={fieldBase}
                />
              </Field>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
              <Field label="Service" htmlFor={`${id}-service`}>
                <SelectField
                  id={`${id}-service`}
                  name="service"
                  value={service}
                  onChange={(value) => {
                    setService(value);
                    if (status.state === "error") {
                      setStatus({ state: "idle" });
                    }
                  }}
                  placeholder="Choose a service"
                  options={contactServiceOptions}
                  required
                />
              </Field>
              {isConsult ? null : (
                <Field label="When do you want to start? (optional)" htmlFor={`${id}-timeframe`}>
                  <SelectField
                    id={`${id}-timeframe`}
                    name="timeframe"
                    value={timeframe}
                    onChange={setTimeframe}
                    placeholder="Choose a timeframe"
                    options={contactTimeframes}
                  />
                </Field>
              )}
            </div>

            <Field label="What do you need?" htmlFor={`${id}-message`} className="flex-none">
              <textarea
                id={`${id}-message`}
                name="message"
                required
                minLength={10}
                maxLength={5000}
                placeholder="Goals, timing, budget range…"
                className={cn(fieldBase, "h-32 resize-y pt-[14px]")}
              />
            </Field>

            <AnimatePresence initial={false}>
              {status.state === "error" ? (
                <motion.p
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
                  className="flex items-start gap-2.5 rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#ff8a8a]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" />
                  <span>{status.message}</span>
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-[14px] leading-[1.45] text-white">
                {sending ? (
                  <span className="inline-block size-1.5 animate-pulse rounded-full bg-accent" />
                ) : null}
                {sending ? "Sending your enquiry…" : "We only use your details to reply."}
              </p>
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className={buttonStyles({
                  variant: "cta",
                  size: "md",
                  className: cn(
                    "group h-[46px] shrink-0 gap-2 px-[22px] text-nav disabled:cursor-wait",
                    isConsult && FIGMA_CTA_CLASS,
                  ),
                })}
              >
                {sending ? (
                  <Loader2
                    size={17}
                    className={reduceMotion ? undefined : "animate-spin"}
                  />
                ) : isConsult ? null : (
                  <Send
                    size={16}
                    strokeWidth={1.9}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                )}
                {sending ? "Sending…" : submitLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
