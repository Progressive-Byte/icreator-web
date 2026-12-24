import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import type { ServicesPageContent } from "@/types";

export function FaqSection({ content }: { content: ServicesPageContent["faq"] }) {
  return (
    <FaqBlock
      faqs={content.items}
      eyebrow={content.eyebrow}
      title={[content.heading, content.accent]}
      copy={content.paragraph}
      layout="wide"
    />
  );
}
