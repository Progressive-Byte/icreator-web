import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import { faqs } from "@/lib/content/services";

export function FaqSection() {
  return <FaqBlock faqs={faqs} layout="wide" />;
}
