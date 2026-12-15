import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { glassButtonClass } from "@/components/sections/shared/primitives";
import { buttonStyles } from "@/components/ui/Button";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Page not found", noIndex: true });

const links = [
  { href: "/work", label: "See our work" },
  { href: "/services", label: "Our services" },
  { href: "/contact", label: "Contact us" },
];

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <Suspense fallback={null}>
        <SmoothScroll />
      </Suspense>
      <SiteHeader />
      <main className="flex-1">
        <section
          aria-label="Page not found"
          className="bg-hero-sweep relative isolate mx-auto mt-4 flex min-h-[640px] w-[calc(100%-2rem)] flex-col justify-center overflow-hidden rounded-[24px] px-5 pt-32 pb-16 sm:mt-7 sm:w-[97%] sm:px-10 lg:min-h-[852px] lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:pt-[168px]"
        >
          <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-10">
            <h1 className="flex flex-col leading-[0.9] tracking-[-0.05em]">
              <span className="hero-enter bg-[linear-gradient(180deg,#9ad6ff_0%,#01a2ff_55%,#0a2ed8_100%)] bg-clip-text text-[7rem] font-normal text-transparent [animation-delay:40ms] sm:text-[10rem] lg:text-[13rem]">
                404/
              </span>
              <span className="hero-enter self-end text-[2.5rem] font-normal text-white [animation-delay:110ms] sm:text-[3.5rem] lg:text-display">
                This page
              </span>
              <em className="hero-enter self-end text-[2.5rem] font-normal italic text-white [animation-delay:160ms] sm:text-[3.5rem] lg:text-display">
                took a day off.
              </em>
            </h1>

            <p className="hero-enter max-w-[440px] text-copy-lg font-light text-[#dce3ea] [animation-delay:220ms]">
              The link may be old or mistyped. Try one of these instead.
            </p>

            <div className="hero-enter flex flex-wrap gap-3 [animation-delay:280ms]">
              <Link
                href="/"
                className={buttonStyles({
                  variant: "cta",
                  className: "h-[46px] px-[22px] text-[15px] font-semibold",
                })}
              >
                Back to home
              </Link>
              {links.map((link) => (
                <Link key={link.href} href={link.href} className={glassButtonClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
