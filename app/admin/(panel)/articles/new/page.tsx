import { ArticleForm } from "@/components/admin/ArticleForm";
import { FreshOnReturn } from "@/components/admin/FreshOnReturn";

export const instant = false;

export default function NewArticlePage() {
  return (
    <FreshOnReturn>
      <ArticleForm />
    </FreshOnReturn>
  );
}
