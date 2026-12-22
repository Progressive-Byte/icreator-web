import { BorderBeam } from "@/components/ui/BorderBeam";
import { TextReveal } from "@/components/ui/TextReveal";
import { ContactForm } from "./ContactForm";
import { DirectContact } from "./DirectContact";

export function ContactHero({ serviceOptions }: { serviceOptions?: readonly string[] }) {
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
        <ContactForm serviceOptions={serviceOptions} />

        <DirectContact />
      </div>
    </section>
  );
}
