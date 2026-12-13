"use client";

import Image from "next/image";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { ApiError, sendContactMessage } from "@/lib/api";
import {
  contactIntents,
  contactServiceOptions,
  contactTimeframes,
  type ContactIntent,
} from "@/lib/content/contact";
import { cn } from "@/lib/utils";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string };

const fieldBase =
  "h-[52px] w-full rounded-[10px] border border-white/[0.12] bg-white/[0.04] px-4 text-[16px] leading-[1.5] text-white transition-colors placeholder:text-white/50 hover:border-white/25 focus:border-accent/70 focus:outline-none";

const labelClass = "text-[14px] font-medium leading-[1.45] text-mist";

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
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className={cn(fieldBase, "cursor-pointer appearance-none pr-10", !value && "text-white/50")}
      >
        <option value="" disabled className="bg-navy text-white/50">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-navy text-white">
            {option}
          </option>
        ))}
      </select>
      <span
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 h-[5px] w-[10px] -translate-y-1/2"
      >
        <span className="absolute inset-[-16%_-8%]">
          <Image src="/images/contact/chevron.svg" alt="" fill />
        </span>
      </span>
    </div>
  );
}

export function ContactForm() {
  const id = useId();
  const [intent, setIntent] = useState<ContactIntent>("New project");
  const [service, setService] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    setStatus({ state: "sending" });

    try {
      await sendContactMessage({
        intent,
        name: text("name"),
        company: text("company") || undefined,
        email: text("email"),
        phone: text("phone") || undefined,
        service,
        timeframe: timeframe || undefined,
        message: text("message"),
      });
      form.reset();
      setService("");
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

  const sending = status.state === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-title`}
      className="relative flex min-w-0 flex-1 flex-col gap-5 rounded-[24px] border border-white/[0.12] bg-white/[0.04] p-6 backdrop-blur-[12px] sm:p-10"
    >
      <span
        aria-hidden
        className="absolute left-[39px] top-[-1px] h-px w-[240px] bg-[linear-gradient(90deg,rgba(1,156,254,0)_0%,#019cfe_50%,rgba(1,156,254,0)_100%)]"
      />

      <h2
        id={`${id}-title`}
        className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-white sm:text-[28px]"
      >
        Tell us about your project
      </h2>

      <fieldset className="flex flex-col gap-3">
        <legend className={cn(labelClass, "mb-3")}>What is this about?</legend>
        <div className="flex flex-wrap gap-2">
          {contactIntents.map((option) => {
            const selected = option === intent;
            return (
              <label
                key={option}
                className={cn(
                  "relative inline-flex cursor-pointer items-center rounded-full border px-4 py-[9px] text-[14px] font-medium leading-[1.45] text-white transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                  selected
                    ? "border-transparent bg-[linear-gradient(90deg,var(--accent-soft)_0%,var(--accent-strong)_100%)]"
                    : "border-white/[0.16] bg-white/[0.04] hover:border-white/30",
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

      <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
        <Field label="Your name" htmlFor={`${id}-name`}>
          <input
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
            onChange={setService}
            placeholder="Choose a service"
            options={contactServiceOptions}
            required
          />
        </Field>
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

      <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-[14px] leading-[1.45]",
            status.state === "error" ? "text-[#ff8a8a]" : "text-white",
          )}
        >
          {status.state === "sent"
            ? "Thanks. A project lead will reply within one working day."
            : status.state === "error"
              ? status.message
              : "We only use your details to reply."}
        </p>
        <button
          type="submit"
          disabled={sending}
          className={buttonStyles({
            variant: "cta",
            size: "md",
            className: "h-[46px] shrink-0 border border-white/30 px-[22px] text-[15px] font-semibold",
          })}
        >
          {sending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
