"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import { AlertCircle, ArrowUpRight, Check, Loader2, Mail, Send } from "lucide-react";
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

export type ContactFormTheme = "dark" | "light";

/** Class names that change between the dark (site) form and the light editorial form. */
const themes = {
  dark: {
    form: "gap-5 rounded-[24px] border border-white/[0.12] bg-white/[0.04] p-6 backdrop-blur-[12px] transition-colors duration-300 hover:border-white/[0.18] sm:p-10",
    stack: "gap-5",
    field: fieldBase,
    textarea: "h-32 resize-y pt-[14px]",
    fieldGap: "gap-2",
    label: labelClass,
    placeholder: "text-white/50",
    open: "border-accent/70 bg-white/[0.06] ring-2 ring-accent/15",
    chevron: "/images/contact/chevron.svg",
    chevronBox: "h-[5px] w-[10px]",
    chevronInset: "absolute inset-[-16%_-8%]",
    list: "rounded-[12px] border border-white/[0.16] bg-[linear-gradient(180deg,rgba(12,42,84,0.96)_0%,rgba(5,17,34,0.98)_100%)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-[20px] [scrollbar-color:rgba(255,255,255,0.22)_transparent] [&::-webkit-scrollbar-thumb]:bg-white/20",
    option: "text-mist/85",
    optionActive: "bg-white/[0.08] text-white",
    optionSelected:
      "bg-[linear-gradient(90deg,rgba(25,200,255,0.2)_0%,rgba(31,91,255,0.16)_100%)] text-white ring-1 ring-accent/25 ring-inset",
    optionEmpty: "text-white/50",
    check: "text-accent",
    legendGap: "gap-3",
    legend: cn(labelClass, "mb-3"),
    chip: "border px-4 py-[9px] text-[14px] font-medium leading-[1.45] text-white has-[:focus-visible]:outline-accent",
    chipOn:
      "border-transparent bg-[linear-gradient(90deg,var(--accent-soft)_0%,var(--accent-strong)_100%)] shadow-[0_6px_20px_-12px_rgba(1,162,255,0.8)]",
    chipOff: "border-white/[0.16] bg-white/[0.04] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.06]",
    title: "text-white",
    error: "border-[#ff8a8a]/30 bg-[#ff8a8a]/10 text-[#ff8a8a]",
    note: "text-[14px] leading-[1.45] text-white",
    successBadge: "bg-accent/15 text-accent ring-1 ring-accent/30",
    successEyebrow: "text-accent",
    successBody: "text-body",
    successStrong: "text-white",
    summary: "divide-white/[0.08] border-white/[0.1] bg-white/[0.03]",
    summaryLabel: "text-white/45",
    summaryValue: "text-white/90",
    link: "text-accent hover:text-white",
  },
  light: {
    form: "gap-6 rounded-[26px] bg-[#fafafa] p-6 transition-shadow duration-300 hover:shadow-[0_24px_60px_-40px_rgba(17,17,17,0.35)] sm:p-8",
    stack: "gap-6",
    field:
      "h-10 w-full rounded-[9px] border border-transparent bg-[#f0f0f0] px-4 text-[15px] leading-[1.4] text-[#111] transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#929292] hover:bg-[#ebebeb] focus:border-[#111]/25 focus:bg-white focus:ring-2 focus:ring-black/5 focus:outline-none",
    textarea: "h-20 min-h-20 resize-y pt-[14px]",
    fieldGap: "gap-[10px]",
    label: "text-[14px] leading-[1.4] text-[#333]",
    placeholder: "text-[#929292]",
    open: "border-[#111]/25 bg-white ring-2 ring-black/5",
    chevron: "/images/landing/lp2/chevron-down.svg",
    chevronBox: "size-4",
    chevronInset: "absolute inset-0",
    list: "rounded-[12px] border border-[#e6e6e6] bg-white shadow-[0_24px_60px_-24px_rgba(17,17,17,0.3)] [scrollbar-color:rgba(0,0,0,0.2)_transparent] [&::-webkit-scrollbar-thumb]:bg-black/15",
    option: "text-[#444]",
    optionActive: "bg-[#f3f3f3] text-[#111]",
    optionSelected: "bg-[#f0f0f0] text-[#111] ring-1 ring-black/10 ring-inset",
    optionEmpty: "text-[#929292]",
    check: "text-[#111]",
    legendGap: "gap-[14px]",
    legend: "mb-[14px] text-[14px] leading-[1.4] text-[#333]",
    chip: "h-[38px] border px-4 text-[14px] leading-none has-[:focus-visible]:outline-[#111]",
    chipOn: "border-[#111] bg-[#111] text-white shadow-[0_8px_20px_-12px_rgba(17,17,17,0.7)]",
    chipOff: "border-[#e6e6e6] bg-white text-[#444] hover:-translate-y-0.5 hover:border-[#c9c9c9] hover:text-[#111]",
    title: "text-[#111]",
    error: "border-[#e62040]/25 bg-[#e62040]/[0.06] text-[#c8102e]",
    note: "text-[13px] leading-[1.4] text-[#777]",
    successBadge: "bg-[#111] text-white",
    successEyebrow: "text-[#e62040]",
    successBody: "text-[#555]",
    successStrong: "text-[#111]",
    summary: "divide-[#e8e8e6] border-[#e8e8e6] bg-white",
    summaryLabel: "text-[#777]",
    summaryValue: "text-[#222]",
    link: "text-[#111] hover:text-[#e62040]",
  },
} satisfies Record<ContactFormTheme, Record<string, string>>;

type ThemeClasses = (typeof themes)[ContactFormTheme];

function Field({
  label,
  htmlFor,
  className,
  children,
  theme = themes.dark,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  children: ReactNode;
  theme?: ThemeClasses;
}) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col", theme.fieldGap, className)}>
      <label htmlFor={htmlFor} className={theme.label}>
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
  theme = themes.dark,
}: {
  theme?: ThemeClasses;
  id: string;
  name: string;
  value: string;
  placeholder: string;
  options: readonly string[];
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
          theme.field,
          "flex cursor-pointer items-center pr-10 text-left",
          !value && theme.placeholder,
          open && theme.open,
        )}
      >
        <span className="truncate">{value || placeholder}</span>
      </button>

      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-200",
          theme.chevronBox,
          open && "rotate-180",
        )}
      >
        <span className={theme.chevronInset}>
          <Image src={theme.chevron} alt="" fill />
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
            className={cn(
              "absolute top-[calc(100%+8px)] right-0 left-0 z-30 max-h-[240px] origin-top overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5",
              theme.list,
            )}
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
                    active ? theme.optionActive : theme.option,
                    selected && theme.optionSelected,
                    !item && !selected && theme.optionEmpty,
                  )}
                >
                  <Check
                    size={15}
                    strokeWidth={2.2}
                    aria-hidden
                    className={cn("shrink-0", theme.check, selected ? "opacity-100" : "opacity-0")}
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
  theme = themes.dark,
}: {
  label: string;
  value: string;
  mono?: boolean;
  theme?: ThemeClasses;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <dt className={theme.summaryLabel}>{label}</dt>
      <dd className={cn("text-right", theme.summaryValue, mono && "font-mono tracking-[0.08em]")}>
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
  /** "light" is the white editorial form of the landing pages. */
  theme?: ContactFormTheme;
  /** Options of the "What is this about?" picker. */
  intents?: readonly string[];
  /** Options of the "When do you want to start?" selector. */
  timeframes?: readonly string[];
  /** For "Email us directly" after sending; empty hides it. */
  directEmail?: string;
  /** Options of the "Service" selector; defaults to the shared static list. */
  serviceOptions?: readonly string[];
  /** Visible form heading; the light form has none. */
  title?: string | null;
};

export function ContactForm({
  variant = "full",
  defaultService = "",
  submitLabel = "Send enquiry",
  consultIntent = "Consultation",
  className,
  theme: themeName = "dark",
  intents = contactIntents,
  timeframes = contactTimeframes,
  directEmail = siteConfig.email,
  serviceOptions = contactServiceOptions,
  title = "Tell us about your project",
}: ContactFormProps = {}) {
  const id = useId();
  const isConsult = variant === "consult";
  const isLight = themeName === "light";
  const t = themes[themeName];
  const tr = useT();
  const services = serviceOptions.map((option) => tr(option));
  const intentOptions = intents.map((option) => tr(option));
  const timeframeOptions = timeframes.map((option) => tr(option));
  const reduceMotion = useReducedMotion();
  const nameRef = useRef<HTMLInputElement>(null);
  const [pickedIntent, setIntent] = useState<string>(intentOptions[0] ?? "");
  const intent: string = isConsult ? tr(consultIntent) : pickedIntent;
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
      setStatus({ state: "error", message: tr("Please choose a service.") });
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
            ? tr(error.message)
            : tr("We could not send your enquiry. Please try again or email us directly."),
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
        "relative flex min-w-0 flex-1 flex-col overflow-hidden",
        t.form,
        className,
      )}
    >
      {isLight ? null : (
        <span
          aria-hidden
          className="absolute left-[40px] top-[-1px] h-px w-[220px] bg-[linear-gradient(90deg,rgba(1,156,254,0)_0%,#019cfe_50%,rgba(1,156,254,0)_100%)]"
        />
      )}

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
                className={cn("flex size-12 items-center justify-center rounded-full", t.successBadge)}
              >
                <Check size={24} strokeWidth={2.4} />
              </motion.span>

              <div className="flex flex-col gap-2">
                <p className={cn("text-[11px] font-medium uppercase leading-none tracking-[0.16em]", t.successEyebrow)}>
                  {tr("Enquiry received")}
                </p>
                <h2
                  id={`${id}-title`}
                  className={cn("text-[24px] font-normal leading-[1.2] tracking-[-0.01em] sm:text-[28px]", t.title)}
                >
                  {tr("Thanks, {name}. We’re on it.", { name: firstName ?? "" })}
                </h2>
                <p className={cn("max-w-[440px] text-[15px] font-light leading-[1.6]", t.successBody)}>
                  {tr("A project lead will reply within one working day to")}{" "}
                  <span className={t.successStrong}>{sent.email}</span>
                  {tr(".")}
                </p>
              </div>
            </div>

            <dl className={cn("divide-y overflow-hidden rounded-xl border text-[13px]", t.summary)}>
              <SummaryRow theme={t} label={tr("Service")} value={sent.service} />
              {sent.timeframe ? <SummaryRow theme={t} label={tr("Start")} value={sent.timeframe} /> : null}
              <SummaryRow theme={t} label={tr("Enquiry type")} value={sent.intent} />
              <SummaryRow theme={t} label={tr("Reference")} value={sent.reference} mono />
            </dl>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={resetForm}
                className={
                  isLight
                    ? "btn-fx inline-flex h-12 items-center justify-center rounded-full bg-[#111] px-6 text-[14px] text-white hover:bg-black"
                    : buttonStyles({
                        variant: "cta",
                        size: "md",
                        className: "h-[46px] px-[22px] text-nav",
                      })
                }
              >
                {tr("Send another enquiry")}
              </button>
              {directEmail ? (
              <a
                href={`mailto:${directEmail}`}
                className={cn("group inline-flex items-center gap-2 text-[14px] font-medium transition-colors", t.link)}
              >
                <Mail size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                {tr("Email us directly")}
              </a>
              ) : null}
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
            className={cn("flex flex-col", t.stack)}
          >
            <h2
              id={`${id}-title`}
              className={cn(
                "text-[24px] font-normal leading-[1.2] tracking-[-0.01em] sm:text-[28px]",
                t.title,
                (isConsult || !title) && "sr-only",
              )}
            >
              {tr(isConsult ? "Book a consultation" : title || "Project enquiry")}
            </h2>

            {isConsult ? null : (
            <fieldset className={cn("flex flex-col", t.legendGap)}>
              <legend className={t.legend}>{tr("What is this about?")}</legend>
              <div className="flex flex-wrap gap-2">
                {intentOptions.map((option) => {
                  const selected = option === intent;

                  return (
                    <label
                      key={option}
                      className={cn(
                        "relative inline-flex cursor-pointer items-center rounded-full transition-all duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 active:scale-[0.98]",
                        t.chip,
                        selected ? t.chipOn : t.chipOff,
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

            <div className={cn("flex flex-col sm:flex-row sm:gap-4", t.stack)}>
              <Field theme={t} label={tr("Your name")} htmlFor={`${id}-name`}>
                <input
                  ref={nameRef}
                  id={`${id}-name`}
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder={tr("e.g. Chan Tai Man")}
                  className={t.field}
                />
              </Field>
              <Field theme={t} label={tr("Company")} htmlFor={`${id}-company`}>
                <input
                  id={`${id}-company`}
                  name="company"
                  autoComplete="organization"
                  maxLength={120}
                  placeholder={tr("Company name")}
                  className={t.field}
                />
              </Field>
            </div>

            <div className={cn("flex flex-col sm:flex-row sm:gap-4", t.stack)}>
              <Field theme={t} label={tr("Work email")} htmlFor={`${id}-email`}>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="name@company.com"
                  className={t.field}
                  // Email-helper extensions (e.g. Temp Mail) inject a style and data attribute
                  // into email fields before React hydrates; ignore that attribute mismatch.
                  suppressHydrationWarning
                />
              </Field>
              <Field theme={t} label={tr("Phone or WhatsApp (optional)")} htmlFor={`${id}-phone`}>
                <input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  placeholder={tr("Country code + number")}
                  className={t.field}
                />
              </Field>
            </div>

            <div className={cn("flex flex-col sm:flex-row sm:gap-4", t.stack)}>
              <Field theme={t} label={tr("Service")} htmlFor={`${id}-service`}>
                <SelectField
                  theme={t}
                  id={`${id}-service`}
                  name="service"
                  value={service}
                  onChange={(value) => {
                    setService(value);
                    if (status.state === "error") {
                      setStatus({ state: "idle" });
                    }
                  }}
                  placeholder={tr("Choose a service")}
                  options={services}
                  required
                />
              </Field>
              {isConsult ? null : (
                <Field theme={t} label={tr("When do you want to start? (optional)")} htmlFor={`${id}-timeframe`}>
                  <SelectField
                  theme={t}
                    id={`${id}-timeframe`}
                    name="timeframe"
                    value={timeframe}
                    onChange={setTimeframe}
                    placeholder={tr("Choose a timeframe")}
                    options={timeframeOptions}
                  />
                </Field>
              )}
            </div>

            <Field theme={t} label={tr("What do you need?")} htmlFor={`${id}-message`} className="flex-none">
              <textarea
                id={`${id}-message`}
                name="message"
                required
                minLength={4}
                maxLength={5000}
                placeholder={tr("Goals, timing, budget range…")}
                className={cn(t.field, t.textarea)}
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
                  className={cn("flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-[13px] leading-[1.5]", t.error)}
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" />
                  <span>{status.message}</span>
                </motion.p>
              ) : null}
            </AnimatePresence>

            {isLight ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* One submit button drawn as the Figma pill + round arrow pair. */}
                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="group inline-flex items-center gap-[10px] self-start rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111] disabled:cursor-wait"
                >
                  <span className="btn-fx inline-flex h-12 w-[166px] items-center justify-center gap-2 rounded-full bg-[#111] px-4 text-[14px] leading-none text-white group-hover:-translate-y-0.5 group-hover:bg-black group-hover:shadow-[0_12px_24px_-12px_rgba(17,17,17,0.6)] group-active:scale-[0.97]">
                    {sending ? (
                      <Loader2 size={16} className={reduceMotion ? undefined : "animate-spin"} />
                    ) : null}
                    {sending ? tr("Sending…") : tr(submitLabel)}
                  </span>
                  <span
                    aria-hidden
                    className="inline-flex size-12 items-center justify-center rounded-full bg-[#111] text-white transition-[translate,rotate,background-color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:rotate-45 group-hover:bg-[#e62040] motion-reduce:transition-none"
                  >
                    <ArrowUpRight size={22} strokeWidth={1.75} />
                  </span>
                </button>
                <p className={cn("flex items-center gap-2 sm:text-right", t.note)}>
                  {sending ? (
                    <span className="inline-block size-1.5 animate-pulse rounded-full bg-[#e62040]" />
                  ) : null}
                  {tr(sending ? "Sending your enquiry…" : "We only use your details to reply.")}
                </p>
              </div>
            ) : (
              <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-[14px] leading-[1.45] text-white">
                  {sending ? (
                    <span className="inline-block size-1.5 animate-pulse rounded-full bg-accent" />
                  ) : null}
                  {tr(sending ? "Sending your enquiry…" : "We only use your details to reply.")}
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
                  {sending ? tr("Sending…") : tr(submitLabel)}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
