import Image from "next/image";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { buttonStyles } from "@/components/ui/Button";
import { directChannels, wechatId, whatsappHref } from "@/lib/content/contact";
import { ContactForm } from "./ContactForm";
import { WeChatQr } from "./WeChatQr";

export function ContactHero() {
  return (
    <section
      id="top"
      aria-label="Contact"
      className="relative isolate mx-auto mt-4 flex w-[calc(100%-2rem)] flex-col gap-12 overflow-hidden rounded-[24px] bg-navy px-4 pt-32 pb-4 sm:mt-6 sm:w-[97%] sm:px-8 sm:pb-8 sm:pt-40 lg:gap-[72px] lg:px-[72px] lg:pt-[168px] lg:pb-[72px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(765.6px 538px at 50% 100%, rgba(27, 77, 125, 0.5), rgba(27, 77, 125, 0))",
        }}
      />

      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <span className="hero-enter relative inline-flex items-start rounded-full border border-white/[0.16] bg-navy-deep px-[14px] py-[6px] [animation-delay:40ms]">
          <span className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
            Contact
          </span>
          <BorderBeam duration={6} />
        </span>

        <h1 className="hero-enter text-balance text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white [animation-delay:90ms] sm:text-[3.5rem] lg:text-display">
          Let’s talk about
          <br />
          <em className="italic text-accent">your next milestone.</em>
        </h1>

        <p className="hero-enter max-w-[560px] text-copy-lg font-light text-body [animation-delay:150ms]">
          Tell us your goals, timing and budget range. A project lead replies within one working
          day.
        </p>
      </div>

      <div className="hero-enter flex flex-col items-stretch gap-6 [animation-delay:210ms] lg:flex-row lg:items-start">
        <ContactForm />

        <aside
          id="direct-contact"
          aria-label="Direct contact"
          className="flex flex-col justify-between gap-10 self-stretch rounded-[24px] border border-white/[0.07] bg-[linear-gradient(180deg,#081520_0%,#0f3358_100%)] px-6 py-8 transition-colors duration-300 hover:border-white/[0.14] sm:px-9 sm:py-10 lg:w-[400px] lg:shrink-0"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-[14px]">
              <Image
                src="/images/contact/avatar.png"
                alt=""
                width={56}
                height={56}
                className="size-14 shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <p className="text-[16px] font-medium leading-[1.5] text-white">Your project lead</p>
                <p className="text-[14px] leading-[1.45] text-body">iCreator · New business</p>
              </div>
            </div>

            <p className="text-[16px] font-light leading-[1.5] text-body">
              You talk to one lead from the first call, and every enquiry gets a reply within one
              working day.
            </p>

            <ul className="flex flex-col text-[14px] leading-[1.45]">
              {directChannels.map((channel, index) => (
                <li
                  key={channel.label}
                  className={
                    index === 0
                      ? "flex justify-between gap-4 border-y border-white/[0.12] py-[14px]"
                      : "flex justify-between gap-4 border-b border-white/[0.12] py-[14px]"
                  }
                >
                  <span className="text-white">{channel.label}</span>
                  <a
                    href={channel.href}
                    className="text-white decoration-accent/60 underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {channel.value}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className:
                  "h-[46px] w-full rounded-lg border-white/[0.16] bg-white/[0.07] px-0 text-white hover:bg-white/[0.12]",
              })}
            >
              Chat on WhatsApp
            </a>

            <div className="flex items-center gap-4">
              <WeChatQr />
              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-medium leading-[1.5] text-white">WeChat</p>
                <p className="text-[14px] leading-[1.45] text-body">ID: {wechatId}</p>
              </div>
            </div>
          </div>

          <p className="text-[12px] leading-[1.4] text-white">
            Business days, 09:00–19:00 · time zone confirmed per project
          </p>
        </aside>
      </div>
    </section>
  );
}
