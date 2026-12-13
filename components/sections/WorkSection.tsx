import Image from "next/image";
import { Play } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { TextReveal } from "@/components/ui/TextReveal";

export function WorkSection() {
  return (
    <section id="work" className="bg-white pt-25 pb-32">
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center">
        <Eyebrow className="justify-center">Selected work</Eyebrow>

        <TextReveal
          as="h2"
          delay={0.1}
          stagger={0.012}
          segments={[
            { text: "Sci-tech brands we helped" },
            { text: "", break: true },
            { text: "explain, launch and grow.", accent: true },
          ]}
          accentClassName="italic text-[#0A8FE8]"
          className="mt-4 max-w-[900px] text-balance text-[2.5rem] font-medium leading-none tracking-normal text-ink sm:text-heading"
        />
      </div>

      <MediaReveal className="mx-auto mt-12 w-full max-w-[1400px] px-6 sm:w-[76.4%] sm:px-0">
        <div className="relative aspect-[1100/620] overflow-hidden rounded-[24px] shadow-[0_30px_30px_-20px_rgba(3,13,20,0.18)]">
          <Image
            src="/images/hero/03.png"
            alt="iCreator showreel still"
            fill
            sizes="(min-width: 1440px) 1100px, 76vw"
            className="object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/15 to-navy/65" />

          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/[0.16] backdrop-blur-md"
          >
            <Play className="size-6 fill-white text-white" />
          </div>

          <div className="absolute inset-x-10 bottom-9 flex items-center justify-between text-sm font-medium">
            <span className="text-white">Showreel 2026</span>
            <span className="text-mist">1:24</span>
          </div>
        </div>
      </MediaReveal>
    </section>
  );
}
