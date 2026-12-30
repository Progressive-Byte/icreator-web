import { PostCard, postGridClass } from "@/components/sections/blog/PostCard";
import { CenteredHero } from "@/components/sections/shared/CenteredHero";
import { insetClass, shellClass } from "@/components/sections/shared/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { getBlogPageContent, getPostCards } from "@/lib/data";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";
import { getT } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";

export const generateMetadata = () =>
  createLocalizedMetadata({
    title: "Blog",
    description:
      "Regular insights from iCreator on animation, brand visuals and B2B video marketing.",
    path: "/blog",
  });

export default async function BlogPage() {
  const [t, { hero, intro }, posts] = await Promise.all([
    getT(),
    getBlogPageContent(),
    getPostCards(),
  ]);

  return (
    <>
      <CenteredHero
        ariaLabel={t("Blog")}
        crumbs={[{ label: t("Home"), href: "/" }, { label: t("Blog") }]}
        title={[hero.heading, hero.accent]}
        copy={hero.paragraph}
        link={
          hero.linkLabel && hero.linkHref
            ? { label: hero.linkLabel, href: hero.linkHref, tone: "soft" }
            : undefined
        }
      />

      <section aria-label={t("Articles")} className="bg-white pt-20 pb-24 sm:pt-24 lg:pt-32 lg:pb-32">
        <div className={cn(shellClass, insetClass)}>
          <Reveal offset={40}>
            <p className="max-w-[1000px] text-balance text-[1.75rem] leading-[1.2] tracking-[-0.02em] text-navy sm:text-[2.25rem] lg:text-[2.75rem]">
              {intro.heading}
              {intro.accent ? <span className="block text-ink-muted">{intro.accent}</span> : null}
            </p>
          </Reveal>

          {posts.length > 0 ? (
            <div className={cn(postGridClass, "mt-12 lg:mt-[72px]")}>
              {posts.map((post, index) => (
                <Reveal key={post.slug} offset={40} delay={(index % 3) * 0.08} amount={0.2}>
                  <PostCard post={post} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-12 text-copy-lg text-ink-muted">{t("New articles are on the way.")}</p>
          )}
        </div>
      </section>
    </>
  );
}
