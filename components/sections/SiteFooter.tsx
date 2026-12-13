import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/seo";

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="border-t border-border/60 py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            © {year} {siteConfig.name}
          </p>
          <p className="mt-2 text-sm text-muted">Crafted with Next.js, Motion, and MongoDB.</p>
        </div>
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          Back to top <ArrowUp className="size-4" />
        </a>
      </Container>
    </footer>
  );
}
