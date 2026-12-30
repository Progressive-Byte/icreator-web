"use client";

import { refreshVideosPage } from "@/app/admin/(panel)/videos/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { PreviewFrame } from "@/components/admin/editor/preview";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  AddButton,
  ImageField,
  move,
  Row,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { getAdminVideosPage, updateAdminVideosPage } from "@/lib/api/admin";
import {
  toVideoSource,
  videoLinkHelp,
  videosPageLimits as limits,
} from "@/lib/content/videos-page-content";
import type { VideoCategory, VideoItem, VideosPageContent, VideosPageRecord } from "@/types";

const checkVideoLink = (value: string) =>
  !value.trim() || toVideoSource(value) ? null : videoLinkHelp;

const isBlankVideo = ({ title, thumb, videoUrl }: VideoItem) =>
  !title.trim() && !thumb.trim() && !videoUrl.trim();

/** Cards that were added but never filled in are dropped. */
function toInput({ hero, groups }: VideosPageContent): VideosPageContent {
  return {
    hero,
    groups: groups
      .map((category) => ({
        ...category,
        videos: category.videos.filter((video) => !isBlankVideo(video)),
      }))
      .filter(({ title, text, videos }) => title.trim() || text.trim() || videos.length > 0),
  };
}

/** The checks the API makes too, with friendlier wording. */
function validate(form: VideosPageContent): string | null {
  const { hero, groups } = toInput(form);
  if (!hero.heading.trim()) return "Add the heading.";
  if (!hero.paragraph.trim()) return "Add the text.";
  for (const { title, videos } of groups) {
    if (!title.trim()) return "Give every category a name.";
    for (const video of videos) {
      if (!video.title.trim()) return `${title}: give every video a title.`;
      if (!video.thumb.trim()) return `Add a picture to “${video.title}”.`;
      if (!toVideoSource(video.videoUrl)) return `“${video.title}”: ${videoLinkHelp}`;
    }
  }
  return null;
}

export function VideosPageForm() {
  return (
    <LoadRecord load={getAdminVideosPage}>
      {(record) => <VideosPageEditor record={record} />}
    </LoadRecord>
  );
}

function VideosPageEditor({ record }: { record: VideosPageRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor<VideosPageContent>({
    initial: record.content,
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminVideosPage(toInput(content));
      return { form: saved.content, updatedAt: saved.updatedAt };
    },
    refresh: refreshVideosPage,
  });
  const { hero, groups: categories } = form;

  const setHero = (key: keyof VideosPageContent["hero"]) => (value: string) =>
    setForm((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));

  const setCategories = (update: (categories: VideoCategory[]) => VideoCategory[]) =>
    setForm((current) => ({ ...current, groups: update(current.groups) }));

  const patchCategory = (index: number, fields: Partial<VideoCategory>) =>
    setCategories((all) => all.map((row, i) => (i === index ? { ...row, ...fields } : row)));

  const setVideos = (index: number, update: (videos: VideoItem[]) => VideoItem[]) =>
    setCategories((all) =>
      all.map((row, i) => (i === index ? { ...row, videos: update(row.videos) } : row)),
    );

  return (
    <EditorForm<string>
      title="Videos"
      viewHref="/videos"
      sections={[
        { id: "hero", label: "Top of page" },
        { id: "categories", label: "Categories" },
        // One tab per category, so its videos are easy to find.
        ...categories.map(({ title }, index) => ({
          id: `category-${index}`,
          label: title.trim() || `Category ${index + 1}`,
        })),
      ]}
      editor={editor}
      preview={(active, localize) => {
        const content = localize(form);
        if (active === "hero") return <HeroPreview hero={content.hero} />;
        const index = /^category-(\d+)$/.exec(active)?.[1];
        return (
          <CategoriesPreview
            categories={index ? content.groups.slice(+index, +index + 1) : content.groups}
          />
        );
      }}
    >
      <Section id="hero" title="Top of page" description="The first panel of the Video page.">
        <Row>
          <TextField
            label="Heading"
            value={hero.heading}
            onChange={setHero("heading")}
            maxLength={limits.heading}
            required
          />
          <TextField
            label="Heading, second line"
            value={hero.accent}
            onChange={setHero("accent")}
            maxLength={limits.accent}
            hint="Shown in blue. Optional."
          />
        </Row>
        <TextArea
          label="Text"
          value={hero.paragraph}
          onChange={setHero("paragraph")}
          maxLength={limits.paragraph}
          required
          counter
          rows={3}
        />
      </Section>

      <Section
        id="categories"
        title="Categories"
        description="The groups of videos, in the order of the page. Each one has its own tab above, where you add its videos. A category without videos is not shown. Removing one also removes its videos."
      >
        <div className="flex flex-col gap-3">
          <CountHeader label="Categories" count={categories.length} max={limits.categories} />
          {categories.map((category, index) => (
            <ListCard
              key={index}
              label={`Category ${index + 1}`}
              title={category.title}
              index={index}
              count={categories.length}
              onMove={(to) => setCategories((all) => move(all, index, to))}
              onRemove={() => setCategories((all) => all.filter((_, i) => i !== index))}
            >
              <TextField
                label="Name"
                value={category.title}
                onChange={(title) => patchCategory(index, { title })}
                maxLength={limits.categoryTitle}
                hint="Shown in capitals on the site."
                required
              />
              <TextField
                label="Text under the name"
                value={category.text}
                onChange={(text) => patchCategory(index, { text })}
                maxLength={limits.categoryText}
                hint="Optional."
              />
            </ListCard>
          ))}
          <AddButton
            label="Add category"
            disabled={categories.length >= limits.categories}
            onClick={() => setCategories((all) => [...all, { title: "", text: "", videos: [] }])}
          />
        </div>
      </Section>

      {categories.map((category, index) => {
        const { videos } = category;
        const name = category.title.trim() || `Category ${index + 1}`;
        const update = (position: number, fields: Partial<VideoItem>) =>
          setVideos(index, (all) =>
            all.map((row, i) => (i === position ? { ...row, ...fields } : row)),
          );
        return (
          <Section key={index} id={`category-${index}`} title={name}>
            <div className="flex flex-col gap-3">
              <CountHeader label="Videos" count={videos.length} max={limits.videos} />
              {videos.map((video, position) => (
                <ListCard
                  key={position}
                  label={`Video ${position + 1}`}
                  title={video.title}
                  thumb={video.thumb}
                  index={position}
                  count={videos.length}
                  onMove={(to) => setVideos(index, (all) => move(all, position, to))}
                  onRemove={() => setVideos(index, (all) => all.filter((_, i) => i !== position))}
                >
                  <TextField
                    label="Title"
                    value={video.title}
                    onChange={(title) => update(position, { title })}
                    maxLength={limits.videoTitle}
                    required
                  />
                  <TextField
                    label="Video link"
                    value={video.videoUrl}
                    onChange={(videoUrl) => update(position, { videoUrl })}
                    maxLength={limits.mediaUrl}
                    check={checkVideoLink}
                    translate={false}
                    placeholder="https://www.youtube.com/watch?v=…"
                    hint={videoLinkHelp}
                    required
                  />
                  <ImageField
                    label="Picture"
                    value={{ src: video.thumb, alt: "" }}
                    onChange={({ src }) => update(position, { thumb: src })}
                    showAlt={false}
                    hint="Shown until the video is played. Use a wide picture (16:9)."
                    required
                    {...uploadHandlers}
                  />
                </ListCard>
              ))}
              <AddButton
                label="Add video"
                disabled={videos.length >= limits.videos}
                onClick={() =>
                  setVideos(index, (all) => [...all, { title: "", thumb: "", videoUrl: "" }])
                }
              />
            </div>
          </Section>
        );
      })}
    </EditorForm>
  );
}

function HeroPreview({ hero }: { hero: VideosPageContent["hero"] }) {
  return (
    <PreviewFrame>
      <div className="flex flex-col items-center rounded-lg bg-hero-sweep px-4 py-10 text-center wrap-anywhere">
        <p className="text-[26px] leading-none tracking-[-0.035em] text-white">
          {hero.heading}
          <span className="block italic text-accent">{hero.accent}</span>
        </p>
        <p className="mt-3 text-[10px] font-light leading-[1.5] text-body">{hero.paragraph}</p>
      </div>
    </PreviewFrame>
  );
}

function CategoriesPreview({ categories }: { categories: VideoCategory[] }) {
  return (
    <PreviewFrame>
      <div className="flex flex-col gap-6 rounded-lg bg-white px-3 py-5 wrap-anywhere">
        {categories.map(({ title, text, videos }, index) => (
          <div key={index}>
            <p className="text-center text-[13px] font-bold uppercase leading-[1.2] text-navy">
              {title || "Name"}
            </p>
            <p className="mt-1 text-center text-[9px] text-ink-muted">{text}</p>
            <div className="mt-3 grid grid-cols-4 gap-1">
              {videos.map(({ thumb }, position) => (
                <div key={position} className="aspect-video overflow-hidden rounded-[3px] bg-ink/10">
                  {thumb.trim() ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={thumb} alt="" loading="lazy" className="size-full object-cover" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PreviewFrame>
  );
}
