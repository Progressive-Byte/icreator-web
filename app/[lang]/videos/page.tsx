import { CenteredHero } from "@/components/sections/shared/CenteredHero";
import { VideoGallery } from "@/components/sections/videos/VideoGallery";
import { getVideosPageContent } from "@/lib/data";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";
import { getT } from "@/lib/i18n/server";

export const generateMetadata = () =>
  createLocalizedMetadata({
    title: "Video",
    description:
      "Animation, live-action and AI video work by iCreator for technology and consumer brands.",
    path: "/videos",
  });

export default async function VideosPage() {
  const [t, { hero, groups }] = await Promise.all([getT(), getVideosPageContent()]);
  const shown = groups.filter(({ videos }) => videos.length > 0);

  return (
    <>
      <CenteredHero
        ariaLabel={t("Video")}
        crumbs={[{ label: t("Home"), href: "/" }, { label: t("Video") }]}
        title={[hero.heading, hero.accent]}
        copy={hero.paragraph}
      />

      <div className="bg-white pt-20 pb-24 lg:pt-28 lg:pb-32">
        {shown.length > 0 ? (
          <VideoGallery categories={shown} />
        ) : (
          <p className="px-5 text-center text-copy-lg text-ink-muted">
            {t("New videos are on the way.")}
          </p>
        )}
      </div>
    </>
  );
}
