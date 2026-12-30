import Link from "@/components/i18n/LocaleLink";
import { Breadcrumbs } from "@/components/sections/shared/primitives";
import { Reveal } from "@/components/ui/Reveal";
import type { PostPage } from "@/lib/data/posts";
import { getT } from "@/lib/i18n/server";
import { ArrowLeft } from "lucide-react";

/** The panel of the case study pages, with sizes that suit the longer titles of articles. */
export async function PostHero({ post }: { post: PostPage }) {
  const t = await getT();
  return (
    <header className="relative isolate mx-auto mt-4 w-shell overflow-hidden rounded-[24px] bg-hero-sweep px-4 pt-32 pb-24 sm:mt-7 sm:px-8 sm:pt-40 lg:mt-6 lg:flex lg:min-h-[500px] lg:px-0 lg:pt-[168px] lg:pb-16">
      <div className="mx-auto grid w-full items-start gap-8 px-2 sm:px-4 lg:w-[89.66%] lg:max-w-[1364px] lg:grid-cols-[minmax(0,820px)_minmax(0,360px)] lg:content-end lg:items-end lg:justify-between lg:px-0">
        <div>
          <Reveal offset={30}>
            <Breadcrumbs items={[{ label: t("Home"), href: "/" }, { label: t("Blog"), href: "/blog" }, { label: post.date }]} />
          </Reveal>
          {/* Not a TextReveal: its spaces are boxes of their own, which indent a wrapped line. */}
          <Reveal offset={40} delay={0.1}>
            <h1
              lang={post.lang}
              className="mt-6 text-balance text-[2.25rem] font-normal leading-[1.08] tracking-[-0.03em] text-white sm:text-[3rem] lg:text-[3.75rem]"
            >
              {post.title}
            </h1>
          </Reveal>
        </div>
        {post.excerpt ? (
          <Reveal offset={40} delay={0.2}>
            <p lang={post.lang} className="text-[18px] font-light leading-[1.45] text-mist">
              {post.excerpt}
            </p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

export async function BackToBlog() {
  const t = await getT();
  return (
    <Link
      href="/blog"
      className="group inline-flex items-center gap-2 text-copy font-medium text-[#0071d6] transition-colors hover:text-navy"
    >
      <ArrowLeft aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
      {t("Back to All Articles")}
    </Link>
  );
}
