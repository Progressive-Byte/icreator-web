import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { FooterGradient } from "@/components/ui/FooterGradient";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { EASE_FOOTER } from "@/lib/motion";
import { siteConfig } from "@/lib/seo";

const services = [
  { label: "Brand strategy & narrative", href: "/services/brand-strategy-narrative" },
  { label: "PR & reputation", href: "/services/pr-reputation" },
  { label: "Event marketing", href: "/services/event-marketing" },
  { label: "Content system", href: "/services/content-system" },
  { label: "Visual & motion", href: "/services/visual-motion" },
  { label: "Growth co-creation", href: "/services/growth-co-creation" },
];

const company = [
  { label: "Work", href: "/work" },
  { label: "How we work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "WeChat", href: "https://www.wechat.com/" },
];

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(#fff_2px,var(--color-navy)_2px)]">
      {/* The white 2px above stops navy showing as a hairline when the seam lands mid-pixel. */}
      {/* The wave stays behind the mask and logo: it is solid navy before the heading starts,
          so the light text below never lands on white. Heights follow the padding below. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[250px] sm:h-[278px] lg:h-[520px]">
        <FooterGradient maxDrift={0.25} />
      </div>

      <div className="relative z-10 mx-auto flex w-[90%] max-w-[1400px] flex-col pt-32 pb-8 lg:pt-80">
        <Reveal offset={150} duration={1} ease={EASE_FOOTER} className="flex justify-center">
          <Image
            src="/footer-logo.svg"
            alt={siteConfig.name}
            width={1200}
            height={148}
            className="h-auto w-[300px] sm:w-[493px]"
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-10">
          <Reveal offset={150} duration={1} delay={0.05} ease={EASE_FOOTER}>
            <h2 className="text-[2.5rem] font-medium leading-[1.05] tracking-[-0.02em] text-white">
              Have a brand
              <br />
              <span className="italic text-accent">to build?</span>
            </h2>
            <p className="mt-2 max-w-[460px] text-copy font-light text-body">
              Tell us what you need. We reply within one working day.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className={buttonStyles({
                  variant: "cta",
                  size: "md",
                  className: "h-[46px] w-[150px] rounded-lg px-0",
                })}
              >
                Start a project
              </Link>
              <a
                href="https://wa.me/85259991089"
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({
                  variant: "secondary",
                  size: "md",
                  className:
                    "h-[46px] w-[183px] rounded-lg border-white/[0.16] bg-white/[0.07] px-0 text-white hover:bg-white/[0.12]",
                })}
              >
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 xl:gap-8">
            <Reveal offset={150} duration={1} delay={0.1} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                Services
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-mist/85">
                {services.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal offset={150} duration={1} delay={0.15} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                Company
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-mist/85">
                {company.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal offset={150} duration={1} delay={0.2} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                Connect
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-mist/85">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a href="tel:+85259991089" className="transition-colors hover:text-white">
                    +852 5999 1089
                  </a>
                </li>
                <li>
                  <a href="tel:+8615817271964" className="transition-colors hover:text-white">
                    +86 15817271964
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/85259991089"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    WhatsApp
                  </a>
                </li>
                <li className="text-mist/70">WeChat</li>
              </ul>
            </Reveal>

            <Reveal offset={150} duration={1} delay={0.25} ease={EASE_FOOTER}>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-mist/60">
                Offices
              </p>
              <div className="mt-5 space-y-4 text-[13px] leading-relaxed text-body">
                <div>
                  <p className="text-[15px] text-mist/90">Hong Kong</p>
                  <p className="mt-1">
                    Flat B3, 10/F Loyong Court
                    <br />
                    Commercial Building, 212-220 Lockhart Road,
                    <br />
                    Wan Chai, HK
                  </p>
                </div>
                <div>
                  <p className="text-[15px] text-mist/90">Shenzhen</p>
                  <p className="mt-1">
                    20E, Huaduyuan Building, #3002
                    <br />
                    Dongmen South Road, Nanhu Street,
                    <br />
                    Luohu District, Shenzhen PRC
                  </p>
                </div>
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
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy policy
            </Link>
            {socials.map((social) => (
              <a
                key={social.label}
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
