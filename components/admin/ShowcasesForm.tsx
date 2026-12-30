"use client";

import { Eye } from "lucide-react";
import type { ReactNode } from "react";
import { refreshShowcases } from "@/app/admin/(panel)/showcases/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { useSiteText } from "@/components/admin/editor/chinese";
import { RowActions } from "@/components/admin/editor/RowActions";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  AddButton,
  Hint,
  move,
  PairInput,
  PairList,
  Row,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { getAdminShowcases, updateAdminShowcases } from "@/lib/api/admin";
import { showcasesLimits } from "@/lib/content/showcases-content";
import type { ProjectFilterOption, ProjectFilters, ShowcasesContent, ShowcasesRecord } from "@/types";
import { fromRecord, optionProblem, toInput, validate } from "./showcases-form/model";

const sections = [
  { id: "hero", label: "Top of page" },
  { id: "filters", label: "Filters" },
] as const;

export function ShowcasesForm() {
  return <LoadRecord load={getAdminShowcases}>{(record) => <ShowcasesEditor record={record} />}</LoadRecord>;
}

function ShowcasesEditor({ record }: { record: ShowcasesRecord }) {
  const { form, setForm, editor } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminShowcases(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshShowcases,
  });

  const set = (key: Exclude<keyof ShowcasesContent, "stats" | "filters">) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const setFilter = (key: keyof ProjectFilters) => (options: ProjectFilterOption[]) =>
    setForm((current) => ({ ...current, filters: { ...current.filters, [key]: options } }));

  return (
    <EditorForm
      title="Showcases"
      viewHref="/work"
      sections={sections}
      editor={editor}
      preview={(active, localize) =>
        active === "hero" ? (
          <HeroPreview content={localize(form)} />
        ) : (
          <FiltersPreview filters={localize(form.filters)} />
        )
      }
    >
      <Section
        id="hero"
        title="Top of page"
        description="The first panel at the top of the Showcases page. The projects below it are edited under Projects."
      >
        <TextField
          label="Small label above the heading"
          value={form.eyebrow}
          onChange={set("eyebrow")}
          maxLength={showcasesLimits.eyebrow}
          required
        />
        <Row>
          <TextField
            label="Heading"
            value={form.heading}
            onChange={set("heading")}
            maxLength={showcasesLimits.heading}
            required
          />
          <TextField
            label="Heading, second line"
            value={form.accent}
            onChange={set("accent")}
            maxLength={showcasesLimits.accent}
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <TextArea
          label="Text"
          value={form.paragraph}
          onChange={set("paragraph")}
          maxLength={showcasesLimits.paragraph}
          required
          counter
          rows={4}
        />
        <PairList
          label="Numbers"
          hint="Shown in a row under the text. Remove all of them to hide the row."
          items={form.stats}
          onChange={(stats) => setForm((current) => ({ ...current, stats }))}
          keys={["value", "label"]}
          placeholders={["5+1", "service areas"]}
          max={showcasesLimits.stats}
          addLabel="Add number"
        />
      </Section>

      <Section
        id="filters"
        title="Filters"
        description="The buttons and lists above the projects. If you rename one, its projects stay in it. If you remove one, its projects are still shown under All work."
      >
        <OptionList
          label="Categories"
          hint="The row of buttons. “All work” is always the first one. To put a project in a category, open the project, then More options."
          options={form.filters.workCategories}
          onChange={setFilter("workCategories")}
          placeholder="Brand strategy"
          addLabel="Add category"
        />
        <OptionList
          label="Sectors"
          options={form.filters.sectors}
          onChange={setFilter("sectors")}
          placeholder="Hard-tech"
          addLabel="Add sector"
        />
        <OptionList
          label="Case types"
          hint="Also shown under the picture of each project."
          options={form.filters.caseTypes}
          onChange={setFilter("caseTypes")}
          placeholder="Launch event"
          addLabel="Add case type"
        />
      </Section>
    </EditorForm>
  );
}

function OptionList({
  label,
  hint,
  options,
  onChange,
  placeholder,
  addLabel,
}: {
  label: string;
  hint?: string;
  options: ProjectFilterOption[];
  onChange: (options: ProjectFilterOption[]) => void;
  placeholder: string;
  addLabel: string;
}) {
  const max = showcasesLimits.filterOptions;
  return (
    <div className="flex flex-col gap-2">
      <span data-zh-head className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        {label}
        <span className="text-[12px] font-normal tabular-nums text-white/55">
          {options.length}/{max}
        </span>
      </span>
      <ol className="flex flex-col gap-2">
        {options.map((option, index) => (
          <li key={index} className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <PairInput
                value={option.label}
                onChange={(value) =>
                  onChange(options.map((row, i) => (i === index ? { ...row, label: value } : row)))
                }
                placeholder={placeholder}
                label={`${label} ${index + 1}`}
                problem={optionProblem(options, index)}
              />
            </div>
            <RowActions
              name={option.label}
              index={index}
              count={options.length}
              onMove={(to) => onChange(move(options, index, to))}
              onRemove={() => onChange(options.filter((_, i) => i !== index))}
            />
          </li>
        ))}
      </ol>
      <AddButton
        label={addLabel}
        disabled={options.length >= max}
        onClick={() => onChange([...options, { id: "", label: "" }])}
      />
      {hint ? <Hint>{hint}</Hint> : null}
    </div>
  );
}

function FiltersPreview({ filters }: { filters: ProjectFilters }) {
  const t = useSiteText();
  const named = (options: ProjectFilterOption[]) => options.filter(({ label }) => label.trim());
  return (
    <PreviewFrame>
      <div className="flex flex-col gap-4 rounded-lg bg-white p-4 text-ink wrap-anywhere">
        <ul className="flex flex-wrap gap-1.5 text-[10px] font-medium">
          <li className="rounded-full bg-ink px-2.5 py-1.5 text-white">{t("All work")}</li>
          {named(filters.workCategories).map((option, index) => (
            <li key={index} className="rounded-full bg-[#F1F3F5] px-2.5 py-1.5">
              {option.label}
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-2 items-start gap-2 text-[10px]">
          {(
            [
              [t("Sector"), filters.sectors],
              [t("Case type"), filters.caseTypes],
            ] as const
          ).map(([title, options]) => (
            <div key={title} className="rounded-xl border border-ink/15 p-2.5">
              <p className="font-medium">{title}</p>
              <ul className="mt-1.5 flex flex-col gap-1 text-ink-soft">
                {named(options).map((option, index) => (
                  <li key={index}>{option.label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PreviewFrame>
  );
}

function PreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
          <Eye size={12} strokeWidth={1.75} />
          Live preview
        </span>
        <span className="text-[10px] text-white/60">Updates as you edit</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function HeroPreview({ content }: { content: ShowcasesContent }) {
  return (
    <PreviewFrame>
      <div className="flex flex-col items-center rounded-lg bg-hero-sweep px-4 py-10 text-center wrap-anywhere">
        <span className="rounded-full border border-white/[0.16] bg-[#0B1A26] px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-mist">
          {content.eyebrow}
        </span>
        <p className="mt-4 text-[26px] leading-none tracking-[-0.035em] text-white">
          {content.heading}
          {content.accent.trim() ? (
            <span className="block italic text-accent">{content.accent}</span>
          ) : null}
        </p>
        <p className="mt-3 max-w-[300px] text-[10px] font-light leading-[1.5] text-body">
          {content.paragraph}
        </p>
        {content.stats.length > 0 ? (
          <dl className="mt-5 flex flex-wrap items-start justify-center gap-x-6 gap-y-3">
            {content.stats.map((stat, index) => (
              <div key={index}>
                <dt className="text-[14px] leading-none text-white">{stat.value}</dt>
                <dd className="mt-1 text-[7px] leading-[1.3] text-[#dce3ea]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </PreviewFrame>
  );
}
