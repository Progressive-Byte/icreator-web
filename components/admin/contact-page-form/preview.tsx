import type { ReactNode } from "react";
import { useSiteText } from "@/components/admin/editor/chinese";
import { PreviewFrame, PreviewIntro } from "@/components/admin/editor/preview";
import { contactRows } from "@/lib/content/contact-page-content";
import { cn } from "@/lib/utils";
import type { ContactPageContent } from "@/types";

export type PreviewSection = keyof ContactPageContent | "offices";

function Picture({ src, className }: { src: string; className: string }) {
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={className} />;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  const t = useSiteText();
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="text-[8px] text-mist">{t(label)}</span>
      <span className="truncate rounded-md border border-white/[0.12] bg-white/[0.04] px-2 py-1.5 text-[9px] text-white/60">
        {children}
      </span>
    </div>
  );
}

function SectionBody({ content, active }: { content: ContactPageContent; active: PreviewSection }) {
  const { hero, form, direct, faq } = content;
  const t = useSiteText();

  if (active === "hero") {
    return (
      <div className="bg-hero-sweep rounded-xl px-4 py-8 text-center">
        <PreviewIntro {...hero} text={hero.paragraph} dark />
        <div className="mt-5 grid grid-cols-[2fr_1fr] gap-2 text-[9px] text-white/60">
          <span className="rounded-lg border border-dashed border-white/20 py-6">Form</span>
          <span className="rounded-lg border border-dashed border-white/20 py-6">Contact</span>
        </div>
      </div>
    );
  }

  if (active === "form") {
    return (
      <div className="bg-hero-sweep rounded-xl p-3">
        <div className="flex flex-col gap-3 rounded-lg border border-white/[0.12] bg-white/[0.04] p-3.5 wrap-anywhere">
          <p className="text-[15px] leading-[1.2] text-white">{form.heading || "Heading"}</p>
          <p className="-mb-1.5 text-[8px] text-mist">{t("What is this about?")}</p>
          <ul className="flex flex-wrap gap-1">
            {form.topics.map((topic, index) => (
              <li
                key={topic}
                className={cn(
                  "rounded-full border px-2 py-1 text-[8px]",
                  index === 0
                    ? "border-accent bg-accent/20 text-white"
                    : "border-white/[0.16] text-body",
                )}
              >
                {topic}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Your name">{t("e.g. Chan Tai Man")}</Field>
            <Field label="Work email">name@company.com</Field>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[8px] text-mist">
              {t("When do you want to start? (optional)")}
            </span>
            <ul className="rounded-md border border-white/[0.12] bg-white/[0.04] py-1 text-[9px] text-white/80">
              {form.timeframes.map((option, index) => (
                <li key={index} className="px-2 py-1">
                  {option}
                </li>
              ))}
            </ul>
          </div>
          <span className="hero-cta self-end rounded-md px-3 py-2 text-[9px] font-medium text-white">
            {form.buttonLabel || "Button text"}
          </span>
        </div>
      </div>
    );
  }

  if (active === "direct") {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[linear-gradient(180deg,#081520_0%,#0f3358_100%)] p-4 text-[10px] text-body wrap-anywhere">
        <div className="flex items-center gap-2.5">
          <Picture src={direct.photo.src} className="size-10 rounded-full object-cover" />
          <div>
            <p className="text-[12px] font-medium text-white">{direct.name || "Name"}</p>
            <p>{direct.role}</p>
          </div>
        </div>
        {direct.note ? <p className="font-light leading-[1.5]">{direct.note}</p> : null}
        <ul className="border-t border-white/[0.12] text-white">
          {contactRows(direct).map((row, index) => (
            <li
              key={index}
              className="flex justify-between gap-3 border-b border-white/[0.12] py-2"
            >
              <span className="shrink-0">{t(row.label)}</span>
              <span className="text-right">{row.value}</span>
            </li>
          ))}
        </ul>
        {direct.whatsapp ? (
          <span className="rounded-md border border-white/[0.16] bg-white/[0.07] py-2 text-center text-white">
            {t("Chat on WhatsApp")}
          </span>
        ) : null}
        {[
          { src: direct.whatsappQr.src, wechat: false, title: "WhatsApp", text: t("Scan to start a chat") },
          {
            src: direct.wechatQr.src,
            title: t("WeChat"),
            text: direct.wechatId && `ID: ${direct.wechatId}`,
            wechat: true,
          },
        ].map((row) =>
          row.src || (row.wechat && row.text) ? (
            <div key={row.title} className="flex items-center gap-2.5">
              <Picture src={row.src} className="size-14 rounded-md bg-white object-contain" />
              <div>
                <p className="text-[11px] font-medium text-white">{row.title}</p>
                <p>{row.text}</p>
              </div>
            </div>
          ) : null,
        )}
        <p className="text-[9px] text-white">{direct.hours}</p>
      </div>
    );
  }

  if (active === "offices") {
    return (
      <div className="bg-sweep rounded-xl p-4">
        <div className="rounded-lg border border-dashed border-white/20 py-8 text-center text-[10px] text-white/70">
          Offices from the About page
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white px-4 py-6">
      <PreviewIntro {...faq} text={faq.paragraph} />
      <ul className="mt-4 border-t border-navy/10 text-[10px] font-medium text-navy wrap-anywhere">
        {faq.items.map((item, index) => (
          <li key={index} className="border-b border-navy/10 py-2">
            {item.question || "Question"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContactPagePreview(props: { content: ContactPageContent; active: PreviewSection }) {
  return (
    <PreviewFrame>
      <SectionBody {...props} />
    </PreviewFrame>
  );
}
