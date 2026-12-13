import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { directChannels, wechatId, whatsappHref } from "@/lib/content/contact";
import { ContactForm } from "./ContactForm";
import { WeChatQr } from "./WeChatQr";

export function ContactHero() {
  return (
    <section
      id="top"
      aria-label="Contact"
      className="relative isolate mx-auto mt-4 flex w-[calc(100%-2rem)] flex-col gap-12 overflow-hidden rounded-[24px] bg-navy px-4 pt-32 pb-4 sm:mt-6 sm:w-[calc(100%-3rem)] sm:px-8 sm:pb-8 sm:pt-40 lg:gap-[72px] lg:px-[72px] lg:pt-[168px] lg:pb-[72px]"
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
        <Reveal offset={40} trigger="mount">
          <span className="relative inline-flex items-start rounded-full border border-white/[0.16] bg-navy-deep px-[14px] py-[6px]">
            <span className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
              Contact
            </span>
            <span
              aria-hidden
              className="absolute bottom-[-1px] right-[19px] h-px w-[96px] bg-[linear-gradient(90deg,rgba(1,156,254,0)_0%,#019cfe_50%,rgba(1,156,254,0)_100%)]"
            />
            <span aria-hidden className="absolute bottom-[-5px] right-[37px] h-[10px] w-[60px]">
              <span className="absolute inset-[-100%_-16.67%]">
                <Image src="/images/contact/glow-bloom.svg" alt="" fill />
              </span>
            </span>
          </span>
        </Reveal>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.15}
          stagger={0.012}
          segments={[
            { text: "Let’s talk about" },
            { text: "", break: true },
            { text: "your next milestone.", accent: true },
          ]}
          className="text-balance text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-display"
        />

        <Reveal offset={40} delay={0.3} trigger="mount">
          <p className="max-w-[560px] text-copy-lg font-light text-body">
            Tell us your goals, timing and budget range. A project lead replies within one
            working day.
          </p>
        </Reveal>
      </div>

      <Reveal
        offset={60}
        delay={0.4}
        trigger="mount"
        className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-start"
      >
        <ContactForm />

        <aside
          id="direct-contact"
          aria-label="Direct contact"
          className="flex flex-col justify-between gap-10 self-stretch rounded-[24px] border border-white/[0.07] bg-[linear-gradient(180deg,#081520_0%,#0f3358_100%)] px-6 py-8 sm:px-9 sm:py-10 lg:w-[400px] lg:shrink-0"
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
                  <a href={channel.href} className="text-white transition-colors hover:text-accent">
                    {channel.value}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[46px] w-full items-center justify-center rounded-lg border border-white/[0.16] bg-white/[0.07] px-[22px] text-[15px] font-semibold leading-none text-white backdrop-blur-[12px] transition-colors hover:bg-white/[0.12]"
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
      </Reveal>
    </section>
  );
}
