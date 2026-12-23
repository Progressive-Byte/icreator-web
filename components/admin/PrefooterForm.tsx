"use client";

import { Eye } from "lucide-react";
import { refreshPrefooter } from "@/app/admin/(panel)/prefooter/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import { Hint, ImageField } from "@/components/admin/project-form/fields";
import { adminInput, adminLabel } from "@/components/admin/styles";
import { getAdminPrefooter, updateAdminPrefooter } from "@/lib/api/admin";
import { cn } from "@/lib/utils";
import type { PrefooterRecord } from "@/types";
import { fromRecord, toInput, validate } from "./prefooter-form/model";

const sections = [{ id: "prefooter", label: "Footer logo" }] as const;

export function PrefooterForm() {
  return <LoadRecord load={getAdminPrefooter}>{(record) => <PrefooterEditor record={record} />}</LoadRecord>;
}

function PrefooterEditor({ record }: { record: PrefooterRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminPrefooter(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshPrefooter,
  });

  const percent = Math.round(form.opacity * 100);
  const updateOpacity = (opacity: number) => setForm((current) => ({ ...current, opacity }));

  return (
    <EditorForm
      title="Footer logo"
      viewHref="/"
      sections={sections}
      editor={editor}
      preview={() => (
        <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
              <Eye size={12} strokeWidth={1.75} />
              Live preview
            </span>
            <span className="text-[10px] text-white/60">Updates as you edit</span>
          </div>
          <div className="p-3">
            <div className="flex h-44 items-center justify-center overflow-hidden rounded-lg bg-navy">
              {form.logo.src.trim() ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.logo.src}
                  alt=""
                  style={{ opacity: form.opacity }}
                  className="h-auto w-24 object-contain"
                />
              ) : (
                <span className="text-[11px] text-white/40">
                  Add a logo to preview it here.
                </span>
              )}
            </div>
            <p className="mt-2 text-center text-[11px] text-white/60">
              {percent}% visible
            </p>
          </div>
        </div>
      )}
    >
      <Section
        id="prefooter"
        title="Footer logo"
        description="The logo above the footer on every page."
      >
        <ImageField
          label="Logo"
          value={form.logo}
          onChange={(logo) =>
            setForm((current) => ({ ...current, logo }))
          }
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
          previewClassName="aspect-[247/266] w-28"
          showAlt={false}
          hint="Use a PNG or WebP with a transparent background."
          required
        />

        <div className={adminLabel}>
          <span>
            Visibility <span className="text-accent">*</span>
          </span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={form.opacity}
              onChange={(event) => updateOpacity(Number(event.target.value))}
              aria-label="Footer logo opacity"
              className="h-2 w-full cursor-pointer accent-[#0A8FE8]"
            />
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={percent}
              onChange={(event) => {
                const raw = event.target.value;
                if (raw === "") return;
                const parsed = Number(raw);
                if (Number.isFinite(parsed)) {
                  updateOpacity(Math.min(100, Math.max(0, parsed)) / 100);
                }
              }}
              aria-label="Footer logo opacity percent"
              className={cn(adminInput, "h-10 w-20 shrink-0 text-center")}
            />
            <span className="shrink-0 text-[13px] tabular-nums text-mist">%</span>
          </div>
          <Hint>0% hides the logo, 100% shows it at full strength.</Hint>
        </div>
      </Section>
    </EditorForm>
  );
}
