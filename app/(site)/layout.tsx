import { Suspense, type ReactNode } from "react";
import { FooterMask } from "@/components/sections/FooterMask";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { getPrefooterContent } from "@/lib/data";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const prefooter = await getPrefooterContent();

  return (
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
  );
}
