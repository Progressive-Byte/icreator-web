import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/sections/blog/PostBody";
import { BackToBlog, PostHero } from "@/components/sections/blog/PostHero";
import { shellClass } from "@/components/sections/shared/primitives";
import { getPostPage } from "@/lib/data";
import { getAllPosts } from "@/lib/data/posts";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";
import { cn } from "@/lib/utils";

export const instant = false;

type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  // Cache Components needs at least one param to build; with no articles the page just 404s.
  if (posts.length === 0) return [{ slug: "__placeholder__" }];
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostPage(slug);

  if (!post) {
    return createLocalizedMetadata({ title: "Article not found", path: `/blog/${slug}`, noIndex: true });
  }

  return createLocalizedMetadata({
    title: post.title,
    description: post.description || undefined,
    path: `/blog/${post.slug}`,
    image: post.coverImage || undefined,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostPage(slug);
  if (!post) notFound();

  return (
    <article>
      <PostHero post={post} />
      <div className={cn(shellClass, "bg-white px-2 pt-6 pb-20 sm:px-8 sm:pt-10 lg:pb-28")}>
        {post.showCover && post.coverImage ? (
          <div className="relative mx-auto mb-12 aspect-[16/10] w-full max-w-[1312px] overflow-hidden rounded-[14px] bg-surface sm:aspect-[2/1] lg:mb-20">
            <Image
              src={post.coverImage}
              alt=""
              fill
              priority
              quality={90}
              sizes="(min-width: 1440px) 1312px, 94vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <PostBody blocks={post.blocks} lang={post.lang} />
        <div className="mx-auto mt-14 w-full max-w-[760px] border-t border-navy/10 pt-8">
          <BackToBlog />
        </div>
      </div>
    </article>
  );
}
