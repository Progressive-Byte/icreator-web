import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { RootShell } from "@/app/RootShell";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { FooterMask } from "@/components/sections/FooterMask";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { getPrefooterContent } from "@/lib/data";
import { isLocale, localeInfo, locales } from "@/lib/i18n/config";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";
import { getClientMessages } from "@/lib/i18n/server";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const generateMetadata = (): Promise<Metadata> => createLocalizedMetadata();

export const viewport: Viewport = {
  themeColor: "#020c13",
  colorScheme: "dark",
};

type SiteLayoutProps = { children: ReactNode; params: Promise<{ lang: string }> };

export default async function SiteLayout({ children, params }: SiteLayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const [prefooter, messages] = await Promise.all([getPrefooterContent(), getClientMessages()]);

  return (
    <RootShell lang={localeInfo[lang].html}>
      <LocaleProvider locale={lang} messages={messages}>
        <div className="flex flex-1 flex-col">
          {/* SmoothScroll reads the pathname to reset scroll on page change; it renders nothing. */}
          <Suspense fallback={null}>
            <SmoothScroll />
          </Suspense>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <FooterMask content={prefooter} />
          <SiteFooter />
        </div>
      </LocaleProvider>
    </RootShell>
  );
}
