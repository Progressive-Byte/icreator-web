import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { ShowreelPlayer } from "@/components/ui/ShowreelPlayer";
import { TextReveal } from "@/components/ui/TextReveal";
import type { TextSegment } from "@/lib/split-text";
import type { HomepageContent } from "@/types";

export function WorkSection({ content }: { content: HomepageContent["video"] }) {
  const segments: TextSegment[] = [{ text: content.heading }];

  if (content.accent.trim()) {
    segments.push({ text: "", break: true }, { text: content.accent, accent: true });
  }

  return (
    <section id="work" className="bg-white pt-25 pb-32">
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center">
        <Eyebrow className="justify-center">{content.eyebrow}</Eyebrow>

        <TextReveal
          as="h2"
          delay={0.1}
          stagger={0.012}
          segments={segments}
          accentClassName="italic text-[#0A8FE8]"
          className="mt-4 max-w-[900px] text-balance text-[2.5rem] font-medium leading-none tracking-normal text-ink sm:text-heading"
        />
      </div>

      <MediaReveal className="mx-auto mt-12 w-full max-w-[1400px] px-6 sm:w-[76.4%] sm:px-0">
        <ShowreelPlayer
          src={content.videoUrl}
          cover={content.cover.src}
          label={content.cover.alt || "iCreator showreel"}
          // The cover is the frame at 0.35s; the silent preview starts there so the swap is seamless.
          previewStart={0.35}
          className="aspect-video rounded-[24px] shadow-[0_30px_30px_-20px_rgba(3,13,20,0.18)]"
        />
      </MediaReveal>
    </section>
  );
}
