import { checkEmail, checkLink, checkPhone } from "@/components/admin/editor/field-errors";
import { normalizePrefooterContent } from "@/lib/content/prefooter-content";
import { isSiteImage } from "@/lib/image-crop";
import type { FooterLink, PrefooterContent, PrefooterInput, PrefooterRecord } from "@/types";

/** Drops rows left completely empty. */
const trimLinks = (links: FooterLink[]) =>
  links
    .map((link) => ({ label: link.label.trim(), href: link.href.trim() }))
    .filter((link) => link.label || link.href);

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: PrefooterRecord | null): PrefooterContent {
  return normalizePrefooterContent(record?.content);
}

/** Form state to API input: trims text, drops empty rows and rounds the opacity. */
export function toInput(state: PrefooterContent): PrefooterInput {
  const { footer } = state;
  return {
    footer: {
      heading: footer.heading.trim(),
      accent: footer.accent.trim(),
      paragraph: footer.paragraph.trim(),
      buttonLabel: footer.buttonLabel.trim(),
      buttonHref: footer.buttonHref.trim(),
      email: footer.email.trim(),
      phones: footer.phones.map((phone) => phone.trim()).filter(Boolean),
      whatsapp: footer.whatsapp.trim(),
      wechatId: footer.wechatId.trim(),
      offices: footer.offices
        .map((office) => ({ city: office.city.trim(), address: office.address.trim() }))
        .filter((office) => office.city || office.address),
      companyLinks: trimLinks(footer.companyLinks),
      socialLinks: trimLinks(footer.socialLinks),
      copyright: footer.copyright.trim(),
    },
    logo: {
      src: state.logo.src.trim(),
      alt: "",
      ...(state.logo.crop ? { crop: state.logo.crop } : {}),
    },
    wordmark: { src: state.wordmark.src.trim(), alt: "" },
    opacity: Math.round(Math.min(1, Math.max(0, state.opacity)) * 100) / 100,
  };
}

const imagePattern = /^(https?:\/\/|\/)/i;

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: PrefooterContent): string | null {
  const src = state.logo.src.trim();
  if (!src) return "Add the emblem.";
  if (!imagePattern.test(src)) return "The emblem URL must start with https:// or /.";
  const wordmark = state.wordmark.src.trim();
  if (!wordmark) return "Add the wide logo.";
  if (!isSiteImage(wordmark)) return "Upload the wide logo instead of linking to another site.";
  if (!Number.isFinite(state.opacity) || state.opacity < 0 || state.opacity > 1) {
    return "Opacity must be between 0 and 1.";
  }

  const { footer } = toInput(state);
  if (!footer.heading) return "Add the footer heading.";
  if (!footer.buttonLabel) return "Add the button text.";
  if (!footer.buttonHref || checkLink(footer.buttonHref)) {
    return "The button needs a page like /contact or a full web address.";
  }
  if (checkEmail(footer.email)) return "Check the email address.";
  if ([footer.whatsapp, ...footer.phones].some((number) => checkPhone(number))) {
    return "Check the phone and WhatsApp numbers: use digits, with the country code first.";
  }
  if (footer.offices.some((office) => !office.city || !office.address)) {
    return "Every office needs a city and an address.";
  }
  for (const link of [...footer.companyLinks, ...footer.socialLinks]) {
    if (!link.label || !link.href) return "Every link needs a text and an address.";
    if (checkLink(link.href)) {
      return `The “${link.label}” link needs a page like /about or a full web address.`;
    }
  }
  if (!footer.copyright) return "Add the copyright line.";
  return null;
}
