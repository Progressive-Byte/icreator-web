import { getT } from "@/lib/i18n/server";
import Link from "@/components/i18n/LocaleLink";
import { Reveal } from "@/components/ui/Reveal";

export async function WorkCta() {
  const t = await getT();
  return (
    <section aria-label={t("Start a project")} className="bg-white pt-24 pb-10 sm:pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto flex max-w-[760px] flex-col items-center px-6 text-center">
        <Reveal offset={40}>
          <p className="text-[17px] font-light text-ink-muted">
            {t("More cases are added as clients approve them.")}
          </p>
        </Reveal>

        <Reveal offset={40} delay={0.08} className="mt-6">
          <Link
            href="/contact"
            className="inline-flex h-[52px] items-center justify-center rounded-lg bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#0B1A26]"
          >
            {t("Talk to us about your project")}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
