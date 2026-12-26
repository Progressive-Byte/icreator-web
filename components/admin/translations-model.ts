import {
  getAboutPage,
  getContactPage,
  getHomepage,
  getHowWeWorkPage,
  getPrefooter,
  getProjects,
  getServices,
  getServicesPage,
  getShowcases,
} from "@/lib/api";
import { getAdminTranslations } from "@/lib/api/admin";
import { normalizeShowcasesContent, withCaseTypeName } from "@/lib/content/showcases-content";
import { isTranslatable, messageKey, toMessages } from "@/lib/i18n/translate";
import { zhHantContent } from "@/lib/i18n/zh-hant/content";
import { zhHantUi } from "@/lib/i18n/zh-hant/ui";
import type { TranslationEntry } from "@/types";

/** The Chinese that comes with the site; used until a text is changed here. */
export const bundled = { ...toMessages(zhHantContent), ...toMessages(zhHantUi) };

export type TextGroup = { id: string; label: string; texts: string[] };

export type TranslationsData = {
  groups: TextGroup[];
  /** Changed texts by message key. */
  changed: Record<string, TranslationEntry>;
  updatedAt: string | null;
};

/** The English sentences inside a piece of content, in page order. */
function collectTexts(content: unknown, field = ""): string[] {
  if (typeof content === "string") {
    return content.trim() && isTranslatable(field, content) ? [content] : [];
  }
  if (Array.isArray(content)) return content.flatMap((item) => collectTexts(item, field));
  if (content && typeof content === "object") {
    // An empty value tells whether the field itself is one that is never translated.
    return Object.entries(content).flatMap(([key, value]) =>
      isTranslatable(key, "text") ? collectTexts(value, key) : [],
    );
  }
  return [];
}

export async function loadTranslations(): Promise<TranslationsData> {
  const [record, home, servicesPage, services, howWeWork, about, contact, footer, savedShowcases, savedProjects] =
    await Promise.all([
      getAdminTranslations(),
      getHomepage(),
      getServicesPage(),
      getServices(),
      getHowWeWorkPage(),
      getAboutPage(),
      getContactPage(),
      getPrefooter(),
      getShowcases(),
      getProjects({ limit: 50 }),
    ]);

  const showcases = normalizeShowcasesContent(savedShowcases);
  const projects = savedProjects.map((project) => withCaseTypeName(project, showcases.filters));

  const pages: Array<[id: string, label: string, content: unknown]> = [
    ["homepage", "Homepage", home],
    ["services-page", "Services page", servicesPage],
    ...services.map(
      (service) =>
        [`service-${service.slug}`, service.title, service] as [string, string, unknown],
    ),
    ["showcases", "Showcases", showcases],
    ["projects", "Projects", projects],
    ["how-we-work", "How we work", howWeWork],
    ["about", "About", about],
    ["contact", "Contact", contact],
    ["footer", "Footer", footer],
    ["interface", "Buttons & forms", Object.keys(zhHantUi)],
  ];

  // A sentence used on several pages has one translation, listed where it appears first.
  const seen = new Set<string>();
  const groups = pages.map(([id, label, content]) => ({
    id,
    label,
    texts: collectTexts(content).filter((text) => {
      const key = messageKey(text);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  }));

  return {
    groups: groups.filter((group) => group.texts.length > 0),
    changed: Object.fromEntries(
      record.entries.map((entry) => [messageKey(entry.source), entry]),
    ),
    updatedAt: record.updatedAt,
  };
}
