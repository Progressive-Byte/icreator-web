"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projectCaseTypes, projectCategories, projectSectors } from "@/lib/data/project-filters";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const subscribeToNothing = () => () => {};
const readSearch = () => window.location.search;
const readServerSearch = () => "";

type WorkGridProps = {
  projects: Project[];
};

type FilterSelectProps = {
  label: string;
  placeholder: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  className?: string;
};

function FilterSelect({
  label,
  placeholder,
  value,
  options,
  onChange,
  className,
}: FilterSelectProps) {
  const t = useT();
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-10 w-full cursor-pointer appearance-none rounded-full border border-ink/15 bg-white pl-5 pr-10 text-[15px] font-medium text-ink outline-none transition-colors hover:border-ink/30 focus-visible:border-accent",
          className,
        )}
      >
        {options.map((option, index) => (
          <option key={option} value={option}>
            {index === 0 ? placeholder : t(option)}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
      />
    </div>
  );
}

export function WorkGrid({ projects }: WorkGridProps) {
  const t = useT();
  const reduceMotion = useReducedMotion();
  const [pickedCategory, setCategory] = useState<string | null>(null);
  const [sector, setSector] = useState<string>(projectSectors[0]);
  const [caseType, setCaseType] = useState<string>(projectCaseTypes[0]);

  // Service pages link here with ?category=…; read it on the client so the page stays static.
  const search = useSyncExternalStore(subscribeToNothing, readSearch, readServerSearch);
  const requested = new URLSearchParams(search).get("category");
  const category =
    pickedCategory ??
    (requested && (projectCategories as readonly string[]).includes(requested)
      ? requested
      : projectCategories[0]);

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        const matchesCategory =
          category === projectCategories[0] || project.categories.includes(category);
        const matchesSector = sector === projectSectors[0] || project.sectorKey === sector;
        // The case type is shown on the card, so it comes in the language of the page.
        const matchesCaseType =
          caseType === projectCaseTypes[0] || project.caseType === t(caseType);

        return matchesCategory && matchesSector && matchesCaseType;
      }),
    [caseType, category, projects, sector, t],
  );

  const resetFilters = () => {
    setCategory(projectCategories[0]);
    setSector(projectSectors[0]);
    setCaseType(projectCaseTypes[0]);
  };

  if (projects.length === 0) {
    return (
      <section aria-label={t("Project list")} className="bg-white px-6 py-24 text-center lg:py-32">
        <h2 className="text-[28px] leading-[1.2] tracking-[-0.01em] text-navy">
          {t("New case studies are on the way.")}
        </h2>
        <p className="mx-auto mt-3 max-w-[440px] text-copy text-ink-muted">
          {t("We are preparing our latest work to share here.")}
        </p>
      </section>
    );
  }

  return (
    <section aria-label={t("Project list")} className="bg-white pt-14 pb-4 lg:pt-16">
      <div className="mx-auto w-full max-w-[1298px] px-6">
        <div className="sticky top-[84px] z-30 -mx-6 flex flex-col gap-5 bg-white/85 px-6 py-4 backdrop-blur-xl sm:top-[116px] lg:flex-row lg:items-center lg:justify-between lg:rounded-[16px]">
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {projectCategories.map((option) => {
              const active = option === category;

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(option)}
                  className={cn(
                    "relative h-10 shrink-0 rounded-full px-5 text-[15px] font-medium leading-none transition-colors",
                    active ? "text-white" : "bg-[#F1F3F5] text-ink hover:bg-[#E7EAED]",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={
                        reduceMotion ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.4 }
                      }
                    />
                  ) : null}
                  <span className="relative z-10">{t(option)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <FilterSelect
              label={t("Filter by sector")}
              placeholder={t("Sector")}
              value={sector}
              options={projectSectors}
              onChange={setSector}
              className="w-[120px]"
            />
            <FilterSelect
              label={t("Filter by case type")}
              placeholder={t("Case type")}
              value={caseType}
              options={projectCaseTypes}
              onChange={setCaseType}
              className="w-[140px]"
            />
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-14">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.55, ease: EASE_OUT_EXPO, delay: index * 0.05 }
                }
                className={project.featured ? "md:col-span-2" : undefined}
              >
                <ProjectCard project={project} featured={project.featured} priority={index < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="text-[17px] text-ink-muted">
              {t("No cases match these filters yet.")}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 items-center rounded-full border border-ink/15 px-5 text-[15px] font-medium text-ink transition-colors hover:border-ink/30"
            >
              {t("Reset filters")}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
