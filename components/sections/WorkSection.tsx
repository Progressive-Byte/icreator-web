import { getT } from "@/lib/i18n/server";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaReveal } from "@/components/ui/MediaReveal";
import { Reveal } from "@/components/ui/Reveal";
import { ShowreelPlayer } from "@/components/ui/ShowreelPlayer";
import { TextReveal } from "@/components/ui/TextReveal";
import { splitVideoParagraph } from "@/lib/content/homepage";
import type { TextSegment } from "@/lib/split-text";
import type { HomepageContent } from "@/types";

export async function WorkSection({ content }: { content: HomepageContent["video"] }) {
  const t = await getT();
  const segments: TextSegment[] = [{ text: content.heading }];

  if (content.accent.trim()) {
    segments.push({ text: "", break: true }, { text: content.accent, accent: true });
  }

  const { lead, accent, rest } = splitVideoParagraph(content.paragraph);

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
          label={content.cover.alt || t("iCreator showreel")}
          // The cover is the frame at 0.35s; the silent preview starts there so the swap is seamless.
          previewStart={0.35}
          className="aspect-video rounded-[24px] shadow-[0_30px_30px_-20px_rgba(3,13,20,0.18)]"
        />
      </MediaReveal>

      {lead ? (
        // Same width as the video, so both columns line up with its edges.
        <div className="mx-auto mt-16 grid w-full max-w-[1400px] gap-6 px-6 sm:w-[76.4%] sm:px-0 lg:mt-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <TextReveal
            as="p"
            stagger={0.008}
            segments={[{ text: lead }, ...(accent ? [{ text: accent, accent: true }] : [])]}
            accentClassName="italic text-[#0A8FE8]"
            className="text-[1.75rem] font-normal leading-[1.16] tracking-[-0.015em] text-ink sm:text-[2.25rem] xl:text-[44px]"
          />
          {rest ? (
            <Reveal delay={0.15} className="lg:pt-2">
              <p className="text-pretty text-copy-lg font-light text-ink-soft">{rest}</p>
            </Reveal>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
