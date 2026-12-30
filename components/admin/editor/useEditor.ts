"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "@/components/admin/toast";
import { ApiError } from "@/lib/api/client";
import { useChinese, type Chinese } from "./useChinese";

type EditorOptions<T> = {
  initial: T;
  updatedAt?: string | null;
  /** Returns the first problem in plain words, or null when the form can be saved. */
  validate: (form: T) => string | null;
  /** Saves and returns the stored version, which becomes the new starting point. */
  save: (form: T) => Promise<{ form: T; updatedAt?: string | null }>;
  /** Clears the public page's cache. A failure here does not undo the save. */
  refresh?: () => Promise<void>;
  /** False for pages without texts of their own, and for a record that does not exist yet. */
  chinese?: boolean;
  /** Said after a save, for records that are not on the site yet. */
  savedNote?: (form: T) => string | null;
};

export type Editor = {
  dirty: boolean;
  saving: boolean;
  uploading: boolean;
  updatedAt: string | null;
  /** Saves, or returns the problem that stopped it so the form can point at the field. */
  submit: () => Promise<string | null>;
  chinese: Chinese;
};

/** Form state, saving and unsaved-changes protection shared by every admin editor. */
export function useEditor<T>({
  initial,
  updatedAt = null,
  validate,
  save,
  refresh,
  chinese: hasChinese = true,
  savedNote,
}: EditorOptions<T>) {
  const [baseline, setBaseline] = useState(initial);
  const [form, setForm] = useState(initial);
  const [savedAt, setSavedAt] = useState(updatedAt);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);

  const { save: saveChinese, ...chinese } = useChinese(hasChinese, form);

  const englishDirty = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(baseline),
    [form, baseline],
  );
  const dirty = englishDirty || chinese.dirty;

  useEffect(() => {
    if (!dirty) return;

    const onUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    // `beforeunload` does not fire for in-app links, so those are checked here.
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || link.getAttribute("target") === "_blank") return;
      if (window.confirm("You have unsaved changes. Leave without saving?")) return;
      event.preventDefault();
      event.stopPropagation();
    };

    window.addEventListener("beforeunload", onUnload);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      window.removeEventListener("click", onClick, true);
    };
  }, [dirty]);

  async function submit() {
    if (saving || uploads > 0) return null;

    const problem = englishDirty ? validate(form) : null;
    if (problem) return problem;

    setSaving(true);

    try {
      let current = form;

      if (englishDirty) {
        const saved = await save(form);
        current = saved.form;
        setBaseline(current);
        // Keep anything typed while the save was running.
        setForm((latest) => (latest === form ? current : latest));
        setSavedAt(saved.updatedAt ?? null);
      }

      const result = await saveChinese(baseline, current);
      if (result.updatedAt) setSavedAt(result.updatedAt);

      let live = true;
      try {
        await Promise.all([englishDirty ? refresh?.() : null, result.refresh?.()]);
      } catch (refreshError) {
        console.error("Saved, but the page cache was not refreshed.", refreshError);
        live = false;
      }

      if (result.failed) {
        toast.error(
          englishDirty
            ? "The English is saved, but its Chinese could not be updated. Please try again."
            : "The Chinese could not be saved. Please try again.",
        );
      } else {
        toast.success(
          [
            savedNote?.(current) ??
              (live
                ? "Saved. Your changes are live."
                : "Saved. The site will update within a few minutes."),
            neededNote(result.needed),
          ].join(" ").trim(),
        );
      }
    } catch (submitError) {
      toast.error(
        submitError instanceof ApiError
          ? submitError.message
          : "Your changes could not be saved. Please try again.",
      );
    } finally {
      setSaving(false);
    }

    return null;
  }

  const editor: Editor = {
    dirty,
    saving,
    uploading: uploads > 0,
    updatedAt: savedAt,
    submit,
    chinese,
  };

  return {
    form,
    setForm,
    editor,
    uploadHandlers: {
      onUploadingChange: (active: boolean) =>
        setUploads((count) => Math.max(0, count + (active ? 1 : -1))),
      onError: toast.error,
    },
  };
}

/** Tells right after a save that visitors of the Chinese page now read some English. */
function neededNote(count: number) {
  if (count === 0) return "";
  return count === 1
    ? "1 changed text needs new Chinese; the Chinese page shows it in English until then."
    : `${count} changed texts need new Chinese; the Chinese page shows them in English until then.`;
}
