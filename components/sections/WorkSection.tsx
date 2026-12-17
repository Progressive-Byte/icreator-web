import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { ShowreelPlayer } from "@/components/ui/ShowreelPlayer";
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
        <ShowreelPlayer
          src="https://qiniu.icreatorevent.com/3MG/icreator%20video3.mp4"
          cover="/images/hero/showreel-cover.jpg"
          // The cover is the frame at 0.35s; the silent preview starts there so the swap is seamless.
          previewStart={0.35}
          className="aspect-video rounded-[24px] shadow-[0_30px_30px_-20px_rgba(3,13,20,0.18)]"
        />
      </MediaReveal>
    </section>
  );
}
