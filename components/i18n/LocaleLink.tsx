"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { localizeHref } from "@/lib/i18n/config";
import { useLocale } from "./LocaleProvider";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** A link that stays in the language of the page. */
export default function LocaleLink({ href, ...props }: LocaleLinkProps) {
  return <Link href={localizeHref(href, useLocale())} {...props} />;
}
