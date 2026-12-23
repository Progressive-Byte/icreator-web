"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "@/components/admin/toast";
import { ApiError } from "@/lib/api/client";

type EditorOptions<T> = {
  initial: T;
  updatedAt?: string | null;
  /** Returns the first problem in plain words, or null when the form can be saved. */
  validate: (form: T) => string | null;
  /** Saves and returns the stored version, which becomes the new starting point. */
  save: (form: T) => Promise<{ form: T; updatedAt?: string | null }>;
  /** Clears the public page's cache. A failure here does not undo the save. */
  refresh?: () => Promise<void>;
};

export type Editor = {
  dirty: boolean;
  saving: boolean;
  uploading: boolean;
  updatedAt: string | null;
  /** Saves, or returns the problem that stopped it so the form can point at the field. */
  submit: () => Promise<string | null>;
};

/** Form state, saving and unsaved-changes protection shared by every admin editor. */
export function useEditor<T>({ initial, updatedAt = null, validate, save, refresh }: EditorOptions<T>) {
  const [baseline, setBaseline] = useState(initial);
  const [form, setForm] = useState(initial);
  const [savedAt, setSavedAt] = useState(updatedAt);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);

  const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(baseline), [form, baseline]);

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

    const problem = validate(form);
    if (problem) return problem;

    setSaving(true);

    try {
      const saved = await save(form);
      setBaseline(saved.form);
      // Keep anything typed while the save was running.
      setForm((current) => (current === form ? saved.form : current));
      setSavedAt(saved.updatedAt ?? null);

      try {
        await refresh?.();
        toast.success("Saved. Your changes are live.");
      } catch (refreshError) {
        console.error("Saved, but the page cache was not refreshed.", refreshError);
        toast.success("Saved. The site will update within a few minutes.");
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
