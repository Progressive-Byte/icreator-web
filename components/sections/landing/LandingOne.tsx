import { getT } from "@/lib/i18n/server";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { DirectContact } from "@/components/sections/contact/DirectContact";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { HeroRise } from "@/components/ui/HeroMotion";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { getContactPageContent } from "@/lib/data";
import { LandingFilm } from "./LandingFilm";
import { LandingMoments, type MomentItem } from "./LandingMoments";

const SHOWREEL = "https://qiniu.icreatorevent.com/3MG/icreator%20video3.mp4";

const tags = ["Design", "Strategy", "Content"];

/** Landing page 1 hero: "Your dedicated external brand team!" over the showreel still. */
export async function LandingOneHero() {
  const t = await getT();
  return (
    <section
      id="top"
      aria-label={t("Your dedicated external brand team")}
      className="bg-hero-sweep relative isolate mx-auto mt-4 flex w-shell flex-col items-center gap-12 overflow-hidden rounded-[24px] px-4 pt-32 pb-4 sm:mt-7 sm:px-8 sm:pt-40 sm:pb-8 lg:gap-16 lg:px-10 lg:pt-[168px] lg:pb-10"
    >
      <div className="flex w-full max-w-[1312px] flex-col gap-8 xl:flex-row xl:items-end xl:justify-between xl:px-8">
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.15}
          stagger={0.03}
          maxDelay={1.6}
          segments={[
            { text: t("Your dedicated external") },
            { text: "", break: true },
            { text: t("brand team！"), accent: true },
          ]}
          accentClassName="italic text-accent"
          className="text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-display xl:whitespace-nowrap"
        />

        <div className="flex w-full max-w-[400px] shrink-0 flex-col gap-5 xl:w-[400px]">
          <HeroRise delay={0.35}>
            <p className="text-[16px] font-light leading-[1.4] text-body sm:text-[18px]">
              <span className="block">{t("Are you looking for")}</span>
              <span className="block text-accent">
                {t("high-end, sophisticated visual design?")}
              </span>
              <span className="block">{t("Are you looking for a creative team that")}</span>
              <span className="block text-accent">
                {t("understands marketing, PR, and market needs?")}
              </span>
            </p>
          </HeroRise>

          <HeroRise delay={0.45}>
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/90 bg-[#020c13]/40 px-3 py-1.5 text-[13px] leading-none text-white transition-[translate,background-color] duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  {t(tag)}
                </li>
              ))}
            </ul>
          </HeroRise>
        </div>
      </div>

      <HeroRise delay={0.55} className="w-full max-w-[1008.762px]">
        <LandingFilm
          cover="/images/landing/lp1/hero-film.jpg"
          src={SHOWREEL}
          className="aspect-[1008.762/507.457]"
        />
      </HeroRise>
    </section>
  );
}

/** Landing page 1 contact block: the enquiry form and the direct-contact card. */
export async function LandingOneContact() {
  const t = await getT();
  const { form, direct } = await getContactPageContent();

  return (
    <section
      id="contact"
      aria-label={t("Contact")}
      className="bg-hero-sweep relative isolate mx-auto mt-6 flex w-shell flex-col gap-12 overflow-hidden rounded-[24px] px-4 pt-10 pb-4 sm:px-8 sm:pb-8 lg:gap-[72px] lg:px-[72px] lg:pb-[72px] [&>*]:mx-auto [&>*]:w-full [&>*]:max-w-[1248px]"
    >
      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <Reveal offset={-40}>
          <span className="relative inline-flex items-start rounded-full border border-white/[0.16] bg-navy-deep px-[14px] py-[6px]">
            <span className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
              {t("Contact")}
            </span>
            <BorderBeam duration={6} />
          </span>
        </Reveal>

        <TextReveal
          as="h2"
          delay={0.1}
          stagger={0.016}
          segments={[
            { text: t("Let’s talk about") },
            { text: "", break: true },
            { text: t("your next milestone."), accent: true },
          ]}
          accentClassName="italic text-accent"
          className="text-balance text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-display"
        />

        <Reveal offset={40} delay={0.15}>
          <p className="max-w-[560px] text-copy-lg font-light text-body">
            {t(
              "Tell us your goals, timing and budget range. A project lead replies within one working day.",
            )}
          </p>
        </Reveal>
      </div>

      <Reveal offset={60} delay={0.1} amount={0.1}>
        <div className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-start">
          <ContactForm
            className="bg-landing-card"
            intents={form.topics}
            timeframes={form.timeframes}
            directEmail={direct.email}
          />

          <DirectContact
            content={{
              ...direct,
              name: t("Your project lead"),
              role: t("iCreator · New business"),
              photo: { src: "/images/landing/lp1/avatar.png", alt: "" },
            }}
            className="bg-landing-card"
          />
        </div>
      </Reveal>
    </section>
  );
}

const moments: MomentItem[] = [
  {
    image: "/images/landing/lp1/marking.jpg",
    number: "01",
    title: "marking",
    crop: { left: 0, top: "-11.89%", width: "100%", height: "111.89%" },
  },
  { image: "/images/landing/lp1/events.jpg", number: "02", title: "events" },
  {
    image: "/images/landing/lp1/design.jpg",
    number: "01",
    title: "DESIGN",
    crop: { left: 0, top: "-11.89%", width: "100%", height: "111.89%" },
  },
  {
    image: "/images/landing/lp1/video.jpg",
    number: "01",
    title: "VIDEO",
    crop: { left: 0, top: "-1.63%", width: "100%", height: "111.89%" },
  },
];

export function LandingOneMoments() {
  return (
    <LandingMoments
      items={moments}
      accentClassName="italic text-[#0A8FE8]"
      imageClassName="aspect-[312/371.79]"
      cardClassName="w-full min-[480px]:w-[calc(50%-8px)] xl:w-[calc(25%-12px)]"
      titleClassName="uppercase"
      className="py-24 lg:py-32"
    />
  );
}
