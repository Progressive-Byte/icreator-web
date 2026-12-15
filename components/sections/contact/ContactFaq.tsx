import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import { contactFaqs } from "@/lib/content/contact";

export function ContactFaq() {
  return <FaqBlock faqs={contactFaqs} title={["Before", "you send."]} wechatHref="#direct-contact" />;
}
