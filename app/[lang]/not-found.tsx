import type { Metadata } from "next";
import Link from "@/components/i18n/LocaleLink";
import { T } from "@/components/i18n/LocaleProvider";
import { glassButtonClass } from "@/components/sections/shared/primitives";
import { buttonStyles } from "@/components/ui/Button";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  createLocalizedMetadata({ title: "Page not found", noIndex: true });

const links = [
  { href: "/work", label: "See our work" },
  { href: "/services", label: "Our services" },
  { href: "/contact", label: "Contact us" },
];

/** Shown inside the site layout, so it already has the header and footer. */
export default function NotFound() {
  return (
      <section
        aria-labelledby="not-found-title"
        className="bg-hero-sweep relative isolate mx-auto mt-4 flex min-h-[640px] w-shell flex-col justify-center overflow-hidden rounded-[24px] px-5 pt-32 pb-16 sm:mt-7 sm:px-10 lg:min-h-[852px] lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:pt-[168px]"
      >
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-10">
          <h1 id="not-found-title" className="flex flex-col leading-[0.9] tracking-[-0.05em]">
            <span className="hero-enter bg-[linear-gradient(180deg,#9ad6ff_0%,#01a2ff_55%,#0a2ed8_100%)] bg-clip-text text-[7rem] font-normal text-transparent [animation-delay:40ms] sm:text-[10rem] lg:text-[13rem]">
              404/
            </span>
            <span className="hero-enter self-end text-[2.5rem] font-normal text-white [animation-delay:110ms] sm:text-[3.5rem] lg:text-display">
              <T>This page</T>
            </span>
            <em className="hero-enter self-end text-[2.5rem] font-normal italic text-white [animation-delay:160ms] sm:text-[3.5rem] lg:text-display">
              <T>took a day off.</T>
            </em>
          </h1>

          <p className="hero-enter max-w-[440px] text-copy-lg font-light text-[#dce3ea] [animation-delay:220ms]">
            <T>The link may be old or mistyped. Try one of these instead.</T>
          </p>

          <div className="hero-enter flex flex-wrap gap-3 [animation-delay:280ms]">
            <Link
              href="/"
              className={buttonStyles({
                variant: "cta",
                className: "h-[46px] px-[22px] text-[15px] font-semibold",
              })}
            >
              <T>Back to home</T>
            </Link>
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={glassButtonClass}>
                <T>{link.label}</T>
              </Link>
            ))}
          </div>
        </div>
      </section>
  );
}
