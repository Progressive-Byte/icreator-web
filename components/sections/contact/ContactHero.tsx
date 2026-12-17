import Image from "next/image";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { buttonStyles } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { directChannels, wechatId, whatsappHref } from "@/lib/content/contact";
import { ContactForm } from "./ContactForm";
import { WeChatQr, WhatsAppQr } from "./WeChatQr";

export function ContactHero() {
  return (
    <section
      id="top"
      aria-label="Contact"
      className="relative isolate mx-auto mt-4 flex w-shell flex-col gap-12 overflow-hidden rounded-[24px] bg-hero-sweep px-4 pt-32 pb-4 sm:mt-7 sm:px-8 sm:pb-8 sm:pt-40 lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:pt-[168px] lg:pb-[72px]"
    >

      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <span className="hero-drop relative inline-flex items-start rounded-full border border-white/[0.16] bg-navy-deep px-[14px] py-[6px]">
          <span className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
            Contact
          </span>
          <BorderBeam duration={6} />
        </span>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={[{ text: "Let’s talk about" }, { text: "", break: true }, { text: "your next milestone.", accent: true }]}
          accentClassName={"italic text-accent"}
          className={"text-balance text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-display"}
        />

        <p className="hero-enter max-w-[560px] text-copy-lg font-light text-body [animation-delay:300ms]">
          Tell us your goals, timing and budget range. A project lead replies within one working
          day.
        </p>
      </div>

      <div className="hero-enter flex flex-col items-stretch gap-6 [animation-delay:450ms] lg:flex-row lg:items-start">
        <ContactForm />

        <aside
          id="direct-contact"
          aria-label="Direct contact"
          className="flex flex-col justify-between gap-10 self-stretch rounded-[24px] border border-white/[0.07] bg-[linear-gradient(180deg,#081520_0%,#0f3358_100%)] px-6 py-8 transition-colors duration-300 hover:border-white/[0.14] sm:px-9 sm:py-10 lg:w-[400px] lg:shrink-0"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-[14px]">
              <Image
                src="/images/project-lead.jpeg"
                alt="Winnie Yi"
                width={56}
                height={56}
                sizes="56px"
                className="size-14 shrink-0 rounded-full object-cover ring-1 ring-white/[0.16]"
              />
              <div className="flex flex-col gap-0.5">
                <p className="text-[16px] font-medium leading-[1.5] text-white">Winnie Yi</p>
                <p className="text-[14px] leading-[1.45] text-body">Project Lead - iCreator</p>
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
                  <span className="shrink-0 text-white">{channel.label}</span>
                  <div className="flex flex-col items-end gap-0.5 text-right">
                    {channel.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="text-white decoration-accent/60 underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {link.value}
                      </a>
                    ))}
                  </div>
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

            <div className="flex items-center gap-4">
              <WhatsAppQr />
              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-medium leading-[1.5] text-white">WhatsApp</p>
                <p className="text-[14px] leading-[1.45] text-body">Scan to start a chat</p>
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
