import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import type { PostCard as PostCardData } from "@/lib/data/posts";
import { cn } from "@/lib/utils";

/** Picture, title and date of an article. The whole card is the link. */
export function PostCard({
  post,
  as: Title = "h2",
  priority,
}: {
  post: PostCardData;
  as?: "h2" | "h3";
  priority?: boolean;
}) {
  return (
    <article className="group relative">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-surface">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1440px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : null}
      </div>
      <Title
        lang={post.lang}
        className="mt-6 border-t border-navy/10 pt-6 text-[20px] font-normal leading-[1.25] tracking-[-0.01em] text-navy lg:text-[22px]"
      >
        <Link
          href={`/blog/${post.slug}`}
          className={cn(
            "transition-colors group-hover:text-[#0071d6] after:absolute after:inset-0 after:rounded-[14px]",
            "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent",
          )}
        >
          {post.title}
        </Link>
      </Title>
      <time dateTime={post.publishedAt.slice(0, 10)} className="mt-3 block text-[14px] leading-[1.45] text-ink-muted">
        {post.date}
      </time>
    </article>
  );
}

export const postGridClass = "grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-[72px]";
