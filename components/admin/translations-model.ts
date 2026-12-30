import {
  getAboutPage,
  getBlogPage,
  getContactPage,
  getHomepage,
  getHowWeWorkPage,
  getPrefooter,
  getProjects,
  getServices,
  getServicesPage,
  getShowcases,
  getVideosPage,
} from "@/lib/api";
import { getAdminTranslations } from "@/lib/api/admin";
import { normalizeShowcasesContent, withCaseTypeName } from "@/lib/content/showcases-content";
import { textsWithoutChinese, toEntries, type Entries } from "@/components/admin/editor/chinese-model";
import { chineseLocales, type ChineseLocale } from "@/lib/i18n/config";
import { collectTexts, messageKey } from "@/lib/i18n/translate";
import { zhHantUi } from "@/lib/i18n/zh-hant/ui";

export type TextGroup = { id: string; label: string; texts: string[] };

export type TranslationsData = {
  groups: TextGroup[];
  /** Texts changed in the admin, by message key and Chinese variant. */
  changed: Record<ChineseLocale, Entries>;
  updatedAt: Record<ChineseLocale, string | null>;
};

/** Everything the site shows, as visitors get it. */
async function loadContent() {
  const [
    home,
    servicesPage,
    services,
    howWeWork,
    about,
    contact,
    footer,
    blogPage,
    videosPage,
    savedShowcases,
    savedProjects,
  ] = await Promise.all([
    getHomepage(),
    getServicesPage(),
    getServices(),
    getHowWeWorkPage(),
    getAboutPage(),
    getContactPage(),
    getPrefooter(),
    getBlogPage(),
    getVideosPage(),
    getShowcases(),
    getProjects({ limit: 50 }),
  ]);

  const showcases = normalizeShowcasesContent(savedShowcases);
  const projects = savedProjects.map((project) => withCaseTypeName(project, showcases.filters));
  return {
    home,
    servicesPage,
    services,
    howWeWork,
    about,
    contact,
    footer,
    blogPage,
    videosPage,
    showcases,
    projects,
  };
}

export async function loadTranslations(): Promise<TranslationsData> {
  const [records, content] = await Promise.all([
    Promise.all(chineseLocales.map((locale) => getAdminTranslations(locale))),
    loadContent(),
  ]);

  const pages: Array<[id: string, label: string, content: unknown]> = [
    ["homepage", "Homepage", content.home],
    ["services-page", "Services page", content.servicesPage],
    ...content.services.map(
      (service) =>
        [`service-${service.slug}`, service.title, service] as [string, string, unknown],
    ),
    ["showcases", "Showcases", content.showcases],
    ["projects", "Projects", content.projects],
    ["blog-page", "Blog page", content.blogPage],
    ["videos-page", "Videos", content.videosPage],
    ["how-we-work", "How we work", content.howWeWork],
    ["about", "About", content.about],
    ["contact", "Contact", content.contact],
    ["footer", "Footer", content.footer],
    ["interface", "Buttons & forms", Object.keys(zhHantUi)],
  ];

  // A sentence used on several pages has one translation, listed where it appears first.
  const seen = new Set<string>();
  const groups = pages.map(([id, label, page]) => ({
    id,
    label,
    texts: collectTexts(page).filter((text) => {
      const key = messageKey(text);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  }));

  return {
    groups: groups.filter((group) => group.texts.length > 0),
    changed: Object.fromEntries(
      chineseLocales.map((locale, index) => [locale, toEntries(records[index].entries)]),
    ) as Record<ChineseLocale, Entries>,
    updatedAt: Object.fromEntries(
      chineseLocales.map((locale, index) => [locale, records[index].updatedAt]),
    ) as Record<ChineseLocale, string | null>,
  };
}

/** A page with texts that visitors of the Chinese site still read in English. */
export type ChineseGap = { label: string; kind?: string; href: string; count: number };

export type ChineseGaps = Record<ChineseLocale, ChineseGap[]>;

export async function loadChineseGaps(): Promise<ChineseGaps> {
  const [records, content] = await Promise.all([
    Promise.all(chineseLocales.map((locale) => getAdminTranslations(locale))),
    loadContent(),
  ]);

  const pages: Array<Omit<ChineseGap, "count"> & { content: unknown }> = [
    { label: "Homepage", href: "/admin/homepage", content: content.home },
    { label: "Services page", href: "/admin/services-page", content: content.servicesPage },
    { label: "Showcases", href: "/admin/showcases", content: content.showcases },
    { label: "Blog page", href: "/admin/blog-page", content: content.blogPage },
    { label: "Videos", href: "/admin/videos", content: content.videosPage },
    { label: "How we work", href: "/admin/how-we-work", content: content.howWeWork },
    { label: "About", href: "/admin/about", content: content.about },
    { label: "Contact", href: "/admin/contact-page", content: content.contact },
    { label: "Footer", href: "/admin/prefooter", content: content.footer },
    ...content.services.map((service) => ({
      label: service.title,
      kind: "Service",
      href: `/admin/services/${service._id}`,
      content: service,
    })),
    ...content.projects.map((project) => ({
      label: project.title,
      kind: "Project",
      href: `/admin/projects/${project._id}`,
      content: project,
    })),
  ];

  return Object.fromEntries(
    chineseLocales.map((locale, index) => {
      const texts = {
        locale,
        saved: toEntries(records[index].entries),
        drafts: {},
        carried: {},
      };
      const gaps = pages
        .map(({ content: page, href, ...rest }) => ({
          ...rest,
          href: `${href}?lang=${locale}`,
          count: textsWithoutChinese(page, texts).length,
        }))
        .filter(({ count }) => count > 0);
      return [locale, gaps];
    }),
  ) as ChineseGaps;
}
