import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy policy",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-28">
      <p className="text-eyebrow font-medium uppercase text-ink-muted">Legal</p>
      <h1 className="mt-4 text-balance text-4xl font-medium tracking-tight text-ink sm:text-5xl">
        Privacy policy
      </h1>
      <p className="mt-6 text-copy-lg font-light leading-relaxed text-ink-muted">
        This privacy policy is being prepared. For any privacy question or request, contact{" "}
        <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">
          {siteConfig.email}
        </a>
        .
      </p>
    </Container>
  );
}
