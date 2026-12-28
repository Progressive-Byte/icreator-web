"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useLocale, useT } from "@/components/i18n/LocaleProvider";
import { localeInfo, locales, localizeHref } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/** Opens the same page in another language. The current language is marked. */
export function LanguageSwitch({ className }: { className?: string }) {
  const t = useT();

  return (
    <div
      role="group"
      aria-label={t("Language")}
      className={cn(
        "h-[34px] w-[122px] items-center rounded-full bg-white/[0.04] p-1 text-[13px] font-medium leading-none text-[#b5bbbf]",
        className,
      )}
    >
      {/* The current page is only known in the browser; until then the links go to the homepage. */}
      <Suspense fallback={<LanguageLinks path="/" />}>
        <CurrentPageLinks />
      </Suspense>
    </div>
  );
}

function CurrentPageLinks() {
  return <LanguageLinks path={usePathname() ?? "/"} />;
}

function LanguageLinks({ path }: { path: string }) {
  const current = useLocale();

  return locales.map((locale) => {
    const { html, label, name } = localeInfo[locale];
    return (
      <Link
        key={locale}
        href={localizeHref(path, locale)}
        hrefLang={html}
        lang={html}
        aria-label={name}
        aria-current={locale === current ? "true" : undefined}
        className={cn(
          "flex h-[26px] flex-1 items-center justify-center rounded-full transition-colors",
          locale === current ? "bg-white/[0.12] text-white" : "hover:text-white",
        )}
      >
        {label}
      </Link>
    );
  });
}
