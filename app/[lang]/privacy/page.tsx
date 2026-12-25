import { getT } from "@/lib/i18n/server";
import { TextReveal } from "@/components/ui/TextReveal";
import { PrivacyToc } from "@/components/sections/privacy/PrivacyToc";
import { Breadcrumbs, h1Class } from "@/components/sections/shared/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = () =>
  createLocalizedMetadata({
  title: "Privacy policy",
  description: "How iCreator handles personal data on this website.",
  path: "/privacy",
});

const sections = [
  {
    id: "who-we-are",
    title: "1. Who we are",
    body: "iCreator is a strategic growth partner for sci-tech brands. This policy explains how we handle personal data on this website.",
  },
  {
    id: "what-we-collect",
    title: "2. What we collect",
    body: "Details you send us through forms, email, WhatsApp or WeChat, such as your name, company, email and phone, plus basic, anonymous site analytics.",
  },
  {
    id: "how-we-use-it",
    title: "3. How we use it",
    body: "Only to reply to you, prepare proposals and improve this site. We do not sell your data or use it for unrelated marketing.",
  },
  {
    id: "who-we-share-it-with",
    title: "4. Who we share it with",
    body: "Trusted service providers who host our site and email, under contract. We follow the data protection laws that apply where you and we operate.",
  },
  {
    id: "cookies",
    title: "5. Cookies",
    body: "We use essential cookies and privacy-friendly analytics. You can turn off non-essential cookies at any time.",
  },
  {
    id: "your-rights",
    title: "6. Your rights and contact",
    body: "You can ask to see, correct or delete your data. Email privacy@icreator.com and we will reply within the time required by applicable law.",
  },
];

export default async function PrivacyPolicyPage() {
  const t = await getT();
  return (
    <>
      <section
        aria-label={t("Privacy policy")}
        className="relative isolate mx-auto mt-4 w-shell overflow-hidden rounded-[24px] bg-navy sm:mt-7"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(700px 320px at 50% 100%, rgba(27, 77, 125, 0.5), rgba(27, 77, 125, 0))",
          }}
        />
        <div className="flex flex-col items-center gap-6 px-5 pt-32 pb-16 text-center sm:pt-40 lg:pt-[168px] lg:pb-20">
          <Breadcrumbs
            className="hero-drop"
            items={[{ label: t("Home"), href: "/" }, { label: t("Privacy policy") }]}
          />
          <TextReveal as="h1" trigger="mount" delay={0.1} stagger={0.02} segments={[{ text: t("Privacy policy") }]} className={h1Class} />
          <p className="hero-enter text-[14px] leading-[1.45] text-body [animation-delay:300ms]">
            {t("Last updated: date to be confirmed · Also in 繁體中文")}
          </p>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1298px] flex-col px-6 gap-12 py-20 sm:w-[97%] lg:flex-row lg:items-start lg:gap-24 lg:py-28">
        <aside className="lg:w-[320px] lg:shrink-0">
          <PrivacyToc items={sections.map(({ id, title }) => ({ id, title: t(title) }))} />
        </aside>

        <div className="min-w-0 flex-1 divide-y divide-navy/10">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-32 py-10 first:pt-0">
              <Reveal offset={30} className="flex flex-col gap-4">
                <h2 className="text-[26px] font-normal leading-[1.2] tracking-[-0.015em] text-navy sm:text-[32px]">
                  {t(section.title)}
                </h2>
                <p className="max-w-[680px] text-copy-lg font-light text-ink-soft">{t(section.body)}</p>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
