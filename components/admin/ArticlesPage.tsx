"use client";

import { refreshArticles } from "@/app/admin/(panel)/articles/actions";
import { RecordList } from "@/components/admin/RecordList";
import { deleteAdminPost, listAdminPosts } from "@/lib/api/admin";
import { formatPostDate, isFinished } from "@/lib/content/posts";
import { localeInfo, locales } from "@/lib/i18n/config";
import type { PostRecord } from "@/types";

export function ArticlesPage() {
  return (
    <RecordList<PostRecord>
      title="Articles"
      description="The articles on the Blog page. Click one to edit it."
      noun="article"
      basePath="/admin/articles"
      load={listAdminPosts}
      remove={deleteAdminPost}
      orderNote="Newest date first, as on the site."
      refresh={refreshArticles}
      thumb={(article) => (
        <span className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-white/[0.06]">
          {article.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.coverImage} alt="" className="h-full w-full object-cover" />
          ) : null}
        </span>
      )}
      detail={({ status, publishedAt, versions }) => (
        <>
          {status === "draft" ? <span className="font-medium text-[#ffc46b]">Draft · </span> : null}
          {[
            formatPostDate(publishedAt, "en"),
            ...locales
              .filter((locale) => isFinished(versions[locale]))
              .map((locale) => localeInfo[locale].name),
          ].join(" · ")}
        </>
      )}
    />
  );
}
