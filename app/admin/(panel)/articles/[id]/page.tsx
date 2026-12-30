import { Suspense } from "react";
import { EditArticle } from "./edit-article";

export const instant = false;

export default function EditArticlePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-[14px] text-white/40">
          Loading article…
        </div>
      }
    >
      <EditArticle />
    </Suspense>
  );
}
