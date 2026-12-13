import type { Metadata } from "next";
import Link from "next/link";
import { AccentText } from "@/components/ui/AccentText";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ title: "Page not found", noIndex: true });

export default function NotFound() {
  return (
    <Container className="flex min-h-dvh flex-col items-center justify-center gap-6 text-center">
      <Eyebrow glow>404</Eyebrow>
      <h1 className="max-w-2xl text-balance text-[2.75rem] font-medium leading-[1.02] tracking-[-0.03em] sm:text-heading">
        This page drifted off the <AccentText>timeline.</AccentText>
      </h1>
      <p className="max-w-md text-copy-lg font-light text-ink-muted">
        The link may be outdated, or the page is still being choreographed.
      </p>
      <Link href="/" className={buttonStyles({ size: "md" })}>
        Return home
      </Link>
    </Container>
  );
}
