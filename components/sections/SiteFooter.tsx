import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import { cacheLife } from "next/cache";
import { FooterGradient } from "@/components/ui/FooterGradient";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { phoneLink, whatsappLink } from "@/lib/content/prefooter-content";
import { getPrefooterContent, getServiceEntries } from "@/lib/data";
import { EASE_FOOTER } from "@/lib/motion";
import { siteConfig } from "@/lib/seo";

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const t = await getT();
  const [year, { footer, wordmark }, services] = await Promise.all([
    getCopyrightYear(),
    getPrefooterContent(),
    getServiceEntries(),
  ]);

  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(#fff_2px,var(--color-navy)_2px)]">
      {/* The white 2px above stops navy showing as a hairline when the seam lands mid-pixel. */}
      {/* The wave stays behind the mask and logo: it is solid navy before the heading starts,
          so the light text below never lands on white. Heights follow the padding below. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[250px] sm:h-[278px] lg:h-[520px]"
      >
        <FooterGradient maxDrift={0.25} />
      </div>

      <div className="relative z-10 mx-auto flex w-[90%] max-w-[1400px] flex-col pt-32 pb-8 lg:pt-80">
        <Reveal offset={150} duration={1} ease={EASE_FOOTER} className="flex justify-center">
          <Image
            src={wordmark.src}
            alt={siteConfig.name}
            width={1200}
            height={148}
            className="h-auto max-h-28 w-[300px] object-contain sm:w-[493px]"
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-10">
          <Reveal offset={150} duration={1} delay={0.05} ease={EASE_FOOTER}>
            <h2 className="text-[2.5rem] font-medium leading-[1.05] tracking-[-0.02em] text-white">
              {footer.heading}
              {footer.accent ? (
                <>
                  <br />
                  <span className="italic text-accent">{footer.accent}</span>
                </>
              ) : null}
            </h2>
            {footer.paragraph ? (
              <p className="mt-2 max-w-[460px] text-copy font-light text-body">
                {footer.paragraph}
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href={footer.buttonHref}
                className={buttonStyles({
                  variant: "cta",
                  size: "md",
                  className: "h-[46px] min-w-[150px] rounded-lg px-4",
                })}
              >
                {footer.buttonLabel}
              </Link>
              {footer.whatsapp ? (
                <a
                  href={whatsappLink(footer.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                    className:
                      "h-[46px] w-[183px] rounded-lg border-white/[0.16] bg-white/[0.07] px-0 text-white hover:bg-white/[0.12]",
                  })}
                >
                  {t("Chat on WhatsApp")}
                </a>
              ) : null}
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 xl:gap-8">
            <Reveal offset={150} duration={1} delay={0.1} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                {t("Services")}
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-mist/85">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services/${service.id}`}
                      className="transition-colors hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal offset={150} duration={1} delay={0.15} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                {t("Company")}
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-mist/85">
                {footer.companyLinks.map((item, index) => (
                  <li key={index}>
                    <Link href={item.href} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal offset={150} duration={1} delay={0.2} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                {t("Connect")}
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-mist/85">
                {footer.email ? (
                  <li>
                    <a
                      href={`mailto:${footer.email}`}
                      className="transition-colors hover:text-white"
                    >
                      {footer.email}
                    </a>
                  </li>
                ) : null}
                {footer.phones.map((phone, index) => (
                  <li key={index}>
                    <a href={phoneLink(phone)} className="transition-colors hover:text-white">
                      {phone}
                    </a>
                  </li>
                ))}
                {footer.whatsapp ? (
                  <li>
                    <a
                      href={whatsappLink(footer.whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      WhatsApp
                    </a>
                  </li>
                ) : null}
                {footer.wechatId ? <li className="text-mist/70">{t("WeChat")}</li> : null}
              </ul>
            </Reveal>

            <Reveal offset={150} duration={1} delay={0.25} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                {t("Offices")}
              </p>
              <div className="mt-5 space-y-4 text-[13px] leading-relaxed text-body">
                {footer.offices.map((office, index) => (
                  <div key={index}>
                    <p className="text-[15px] text-mist/90">{office.city}</p>
                    <p className="mt-1 whitespace-pre-line">{office.address}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal
          offset={40}
          duration={1}
          delay={0.3}
          ease={EASE_FOOTER}
          className="mt-10 flex flex-col gap-5 text-xs text-mist/70 sm:flex-row sm:items-center sm:justify-between lg:mt-12"
        >
          <p>
            © {year} {footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t("Privacy policy")}
            </Link>
            {footer.socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
