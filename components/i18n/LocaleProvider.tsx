"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { createTranslate, type Messages, type Translate } from "@/lib/i18n/translate";

type LocaleContextValue = { locale: Locale; t: Translate };

/** English outside a provider, e.g. for the site components shown in the admin previews. */
const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  t: createTranslate(),
});

export function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ locale, t: createTranslate(messages) }), [locale, messages]);
  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export const useLocale = () => useContext(LocaleContext).locale;
export const useT = () => useContext(LocaleContext).t;

/** An interface text, for components used on both the server and the client. */
export function T({ children }: { children: string }) {
  return useT()(children);
}
