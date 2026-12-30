import Link from "@/components/i18n/LocaleLink";
import {
  darkButtonClass,
  insetClass,
  SectionIntro,
  shellClass,
  twoLine,
} from "@/components/sections/shared/primitives";
import { Reveal } from "@/components/ui/Reveal";
import type { PostCard as PostCardData } from "@/lib/data/posts";
import { cn } from "@/lib/utils";
import type { HomepageContent } from "@/types";
import { PostCard, postGridClass } from "./PostCard";

/** The newest articles on the homepage. */
export function BlogSection({
  content,
  posts,
}: {
  content: HomepageContent["blog"];
  posts: PostCardData[];
}) {
  return (
    <section aria-label={content.eyebrow} className="bg-white pb-24 lg:pb-[128px]">
      <div className={cn(shellClass, insetClass)}>
        <SectionIntro
          layout="split"
          eyebrow={content.eyebrow}
          title={twoLine(content.heading, content.accent)}
          copy={content.paragraph}
        />
        <div className={cn(postGridClass, "mt-12 lg:mt-16")}>
          {posts.map((post, index) => (
            <Reveal key={post.slug} offset={40} delay={index * 0.08} amount={0.2}>
              <PostCard post={post} as="h3" />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center lg:mt-16">
          <Link href="/blog" className={darkButtonClass}>
            {content.buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
