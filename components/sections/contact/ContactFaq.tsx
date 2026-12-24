import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import type { ContactPageContent } from "@/types";

export function ContactFaq({ content }: { content: ContactPageContent["faq"] }) {
  return (
    <FaqBlock
      faqs={content.items}
      eyebrow={content.eyebrow}
      title={[content.heading, content.accent]}
      copy={content.paragraph}
      wechatHref="#direct-contact"
    />
  );
}
