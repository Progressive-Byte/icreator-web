import { normalizePrefooterContent } from "@/lib/content/prefooter-content";
import type { PrefooterContent, PrefooterInput, PrefooterRecord } from "@/types";

/** Builds fresh form state from a stored record (or the defaults when none exists yet). */
export function fromRecord(record?: PrefooterRecord | null): PrefooterContent {
  return normalizePrefooterContent(record?.content);
}

/** Form state to API input: trims the logo URL and rounds the opacity to two decimals. */
export function toInput(state: PrefooterContent): PrefooterInput {
  return {
    logo: {
      src: state.logo.src.trim(),
      alt: "",
      ...(state.logo.crop ? { crop: state.logo.crop } : {}),
    },
    opacity: Math.round(Math.min(1, Math.max(0, state.opacity)) * 100) / 100,
  };
}

const imagePattern = /^(https?:\/\/|\/)/i;

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: PrefooterContent): string | null {
  const src = state.logo.src.trim();
  if (!src) return "Add the prefooter logo image.";
  if (!imagePattern.test(src)) return "The logo URL must start with https:// or /.";
  if (!Number.isFinite(state.opacity) || state.opacity < 0 || state.opacity > 1) {
    return "Opacity must be between 0 and 1.";
  }
  return null;
}
