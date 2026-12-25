import { getT } from "@/lib/i18n/server";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactQr } from "@/components/sections/contact/ContactQr";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { contactRows } from "@/lib/content/contact-page-content";
import { whatsappLink } from "@/lib/content/prefooter-content";
import { getContactPageContent } from "@/lib/data";
import type { ContactPageContent } from "@/types";
import { LandingMoments, type MomentItem } from "./LandingMoments";

const animationIntents = [
  "New project",
  "frame-by-frame",
  "Explainer Video",
  "live-action",
  "AIGC video",
  "3D animation",
] as const;

/** The light "Your project lead" card beside the enquiry form. */
async function LeadCard({ content }: { content: ContactPageContent["direct"] }) {
  const t = await getT();
  const { whatsapp, whatsappQr, wechatId, wechatQr, hours } = content;

  return (
    <aside
      aria-label={t("Direct contact")}
      className="flex flex-col justify-between gap-7 rounded-[26px] bg-[#f8f8f7] p-6 transition-shadow duration-300 hover:shadow-[0_24px_60px_-40px_rgba(17,17,17,0.35)] sm:p-[30px] xl:min-h-[624px]"
    >
      <div className="flex items-center gap-4">
        <Image
          src="/images/landing/lp1/avatar.png"
          alt={t("iCreator project lead")}
          width={52}
          height={52}
          sizes="52px"
          className="size-[52px] shrink-0 rounded-[26px] object-cover"
        />
        <div className="flex min-w-0 flex-col gap-1 leading-[1.4]">
          <p className="text-[17px] font-medium text-[#151515]">{t("Your project lead")}</p>
          <p className="text-[13px] text-[#777]">{t("iCreator · New business")}</p>
        </div>
      </div>

      <ul className="flex flex-col text-[13px] leading-[1.4]">
        {contactRows(content).map((row, index) => (
          <li key={index} className="flex items-start gap-4 border-b border-[#e8e8e6] py-4">
            <span className="w-[90px] shrink-0 text-[#666]">{t(row.label)}</span>
            <span className="flex min-w-0 flex-1 flex-col items-end text-right">
              <a
                href={row.href}
                className="break-all text-[#222] decoration-[#e62040]/60 underline-offset-4 transition-colors hover:text-[#e62040] hover:underline"
              >
                {row.value}
              </a>
            </span>
          </li>
        ))}
      </ul>

      {whatsapp ? (
        <a
          href={whatsappLink(whatsapp)}
          target="_blank"
          rel="noreferrer"
          className="group btn-fx inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111] px-4 py-3 text-[14px] leading-none text-white hover:bg-black hover:shadow-[0_12px_24px_-12px_rgba(17,17,17,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
        >
          {t("Chat on WhatsApp")}
          <ArrowUpRight
            aria-hidden
            size={15}
            strokeWidth={1.75}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      ) : null}

      {wechatQr.src || wechatId ? (
        <div className="flex items-center gap-5">
          {wechatQr.src ? <ContactQr src={wechatQr.src} label={t("WeChat QR code")} /> : null}
          <div className="flex min-w-0 flex-col gap-1.5 leading-[1.4]">
            <p className="text-[16px] font-medium text-[#222]">{t("WeChat")}</p>
            {wechatId ? <p className="text-[14px] text-[#777]">ID: {wechatId}</p> : null}
          </div>
        </div>
      ) : null}

      {whatsappQr.src ? (
        <div className="flex items-center gap-5">
          <ContactQr src={whatsappQr.src} label={t("WhatsApp QR code")} />
          <div className="flex min-w-0 flex-col gap-1.5 leading-[1.4]">
            <p className="text-[16px] font-medium text-[#222]">WhatsApp</p>
            <p className="text-[14px] text-[#777]">{t("Scan to start a chat")}</p>
          </div>
        </div>
      ) : null}

      <p className="text-[12px] leading-[1.4] text-[#777]">
        {hours.split(" · ").map((part, index) => (
          <span key={index} className="block first-letter:uppercase">
            {part}
          </span>
        ))}
      </p>
    </aside>
  );
}

/** "Have a Story to Tell?": the white editorial enquiry block of landing page 2. */
export async function LandingTwoEnquiry() {
  const t = await getT();
  const { form, direct } = await getContactPageContent();

  return (
    <section id="contact" aria-label={t("Project enquiry")} className="mt-6 bg-white">
      {/* 1280px content column (80px margins in the 1440 frame), centred on wider screens. */}
      <div className="mx-auto w-full max-w-[1344px] px-5 pt-14 pb-8 sm:px-8 lg:pt-[84px]">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-end xl:gap-7">
          <div className="flex flex-col items-start gap-[22px]">
            <Reveal offset={-40}>
              <span className="inline-flex w-[126px] justify-center rounded-full bg-[#f7f7f7] p-[9px] text-[13px] leading-[1.4] text-[#444]">
                {t("Let’s talk")}
              </span>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              stagger={0.014}
              segments={[
                { text: t("Have a Story to Tell?") },
                { text: "", break: true },
                { text: t("Let’s Shape It into Animation."), accent: true },
              ]}
              accentClassName="italic leading-none tracking-[-0.025em] text-[#e62040]"
              className="text-[2.25rem] font-normal leading-[1.04] tracking-[-0.05em] text-[#111] sm:text-[3.25rem] lg:text-[64px]"
            />
          </div>
          <Reveal offset={40} delay={0.15} className="xl:pb-1">
            <p className="max-w-[342px] text-[17px] leading-[1.4] text-[#555]">
              {t(
                "You talk to one lead from the first call, and every enquiry gets a reply within one working day.",
              )}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:mt-[82px] xl:grid-cols-[minmax(0,1fr)_400px] xl:items-stretch">
          <Reveal offset={60} delay={0.05} amount={0.1} className="flex min-w-0">
            <ContactForm
              theme="light"
              intents={animationIntents.map((intent) => t(intent))}
              timeframes={form.timeframes}
              directEmail={direct.email}
              title={null}
            />
          </Reveal>
          <Reveal offset={60} delay={0.15} amount={0.1}>
            <LeadCard content={direct} />
          </Reveal>
        </div>

        <Reveal offset={20} amount={0.5}>
          <div className="mt-14 flex justify-between gap-4 border-t border-[#eaeaea] pt-[22px] text-[13px] leading-[1.4] text-[#777] lg:mt-[72px]">
            <p>iCreator</p>
            <p className="text-right">{t("Hong Kong · Shenzhen")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const W = "/images/landing/lp2/work";

const moments: MomentItem[] = [
  { image: `${W}/01.jpg`, number: "01", title: "Explainer Video" },
  { image: `${W}/02.jpg`, number: "02", title: "2D UI Animation" },
  { image: `${W}/03.jpg`, number: "03", title: "2D animation" },
  {
    image: `${W}/04.jpg`,
    number: "04",
    title: "3D animation",
    crop: { left: "-5.74%", top: 0, width: "134.62%", height: "100%" },
  },
  { image: `${W}/05.jpg`, number: "05", title: "frame-by-frame" },
  { image: `${W}/06.jpg`, number: "06", title: "AIGC" },
  { image: `${W}/07.jpg`, number: "07", title: "live-action animation" },
];

export function LandingTwoMoments() {
  return (
    <LandingMoments
      items={moments}
      accentClassName="italic text-[#e62040]"
      imageClassName="aspect-[312/560]"
      // Four cards, then three centred, with 64px between the rows from lg.
      cardClassName="w-[calc(50%-8px)] lg:w-[calc(25%-12px)] lg:[&:nth-child(n+5)]:mt-12"
      className="mt-6 pt-14 pb-24 lg:pb-32"
    />
  );
}
