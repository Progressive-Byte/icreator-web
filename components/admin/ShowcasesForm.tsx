"use client";

import { Eye } from "lucide-react";
import { refreshShowcases } from "@/app/admin/(panel)/showcases/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import { PairList, Row, TextArea, TextField } from "@/components/admin/project-form/fields";
import { getAdminShowcases, updateAdminShowcases } from "@/lib/api/admin";
import { showcasesLimits } from "@/lib/content/showcases-content";
import type { ShowcasesContent, ShowcasesRecord } from "@/types";
import { fromRecord, toInput, validate } from "./showcases-form/model";

const sections = [{ id: "hero", label: "Top of page" }] as const;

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

  const set = (key: Exclude<keyof ShowcasesContent, "stats">) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <EditorForm
      title="Showcases"
      viewHref="/work"
      sections={sections}
      editor={editor}
      preview={() => <HeroPreview content={form} />}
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
    </EditorForm>
  );
}

function HeroPreview({ content }: { content: ShowcasesContent }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
          <Eye size={12} strokeWidth={1.75} />
          Live preview
        </span>
        <span className="text-[10px] text-white/60">Updates as you edit</span>
      </div>
      <div className="p-3">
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
      </div>
    </div>
  );
}
