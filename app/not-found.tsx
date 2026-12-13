import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Page not found", noIndex: true });

export default function NotFound() {
  return (
    <Container className="flex min-h-dvh flex-col items-center justify-center gap-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">404</p>
      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        This page drifted off the timeline.
      </h1>
      <p className="max-w-md text-muted">
        The link may be outdated, or the page is still being choreographed.
      </p>
      <Link
        href="/"
        className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.02]"
      >
        Return home
      </Link>
    </Container>
  );
}
