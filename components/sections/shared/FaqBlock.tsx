import { whatsappLink } from "@/lib/content/prefooter-content";
import { getContactPageContent } from "@/lib/data";
import { FaqPanel, type FaqPanelProps } from "./FaqPanel";

/** The FAQ section of any page. Its WhatsApp button uses the number of the Contact page. */
export async function FaqBlock(props: Omit<FaqPanelProps, "whatsappHref">) {
  const { whatsapp } = (await getContactPageContent()).direct;
  return <FaqPanel {...props} whatsappHref={whatsapp ? whatsappLink(whatsapp) : undefined} />;
}
