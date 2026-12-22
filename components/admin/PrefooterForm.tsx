"use client";

import { ExternalLink, Eye } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { refreshPrefooter } from "@/app/admin/(panel)/prefooter/actions";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  Hint,
  ImageField,
  Section,
} from "@/components/admin/project-form/fields";
import { adminInput, adminLabel, adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { getAdminPrefooter, updateAdminPrefooter } from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";
import { cn, formatDate } from "@/lib/utils";
import type { PrefooterContent } from "@/types";
import { fromRecord, toInput, validate } from "./prefooter-form/model";

export function PrefooterForm() {
  const [initial, setInitial] = useState<PrefooterContent | null>(null);
  const [form, setForm] = useState<PrefooterContent | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getAdminPrefooter()
      .then((record) => {
        if (!active) return;
        const content = fromRecord(record);
        setInitial(content);
        setForm(content);
        setUpdatedAt(record.updatedAt ?? null);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setLoadError(
          error instanceof Error ? error.message : "Could not load the prefooter content.",
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reload]);

  const dirty = useMemo(() => {
    if (!form || !initial) return false;
    return JSON.stringify(form) !== JSON.stringify(initial);
  }, [form, initial]);

  const busy = saving || uploads > 0;

  useEffect(() => {
    if (!dirty || saving) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, saving]);

  const uploadHandlers = {
    onUploadingChange: (active: boolean) =>
      setUploads((count) => Math.max(0, count + (active ? 1 : -1))),
    onError: (message: string) => setError(message),
  };

  function updateOpacity(opacity: number) {
    setForm((current) => (current ? { ...current, opacity } : current));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form || busy) return;

    const problem = validate(form);
    if (problem) {
      setError(problem);
      setSavedNote(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setError(null);
    setSavedNote(null);
    setSaving(true);

    try {
      const saved = await updateAdminPrefooter(toInput(form));
      const content = fromRecord(saved);

      setInitial(content);
      setForm(content);
      setUpdatedAt(saved.updatedAt ?? null);

      try {
        await refreshPrefooter();
        setSavedNote("Saved. The prefooter logo is updated.");
      } catch (refreshError) {
        console.error("Prefooter saved, but cache refresh failed.", refreshError);
        setSavedNote("Saved. The prefooter cache will refresh shortly.");
      }
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : "Could not save the prefooter content. Please try again.",
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-[14px] text-body">Loading prefooter…</p>;
  }

  if (!form || !initial) {
    return (
      <div className={cn(adminPanel, "p-5 sm:p-6")}>
        <p role="alert" className="text-[14px] text-[#ff8a8a]">
          {loadError ?? "Could not load the prefooter content."}
        </p>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setLoadError(null);
            setReload((value) => value + 1);
          }}
          className={buttonStyles({
            variant: "secondary",
            size: "md",
            className: "mt-4 h-9 px-4 text-[13px]",
          })}
        >
          Try again
        </button>
      </div>
    );
  }

  const percent = Math.round(form.opacity * 100);

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <PageHeader
        title="Prefooter"
        description="Manage the decorative logo that sits between the page and the footer, and how visible it is."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({
                variant: "ghost",
                size: "md",
                className: "h-10 gap-2 px-3 text-[13px]",
              })}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              View site
            </Link>
            <button
              type="submit"
              disabled={busy}
              className={buttonStyles({
                variant: "cta",
                size: "md",
                className: "h-10 px-5 text-[13px]",
              })}
            >
              {saving ? "Saving…" : uploads > 0 ? "Uploading…" : "Save changes"}
            </button>
          </div>
        }
      />

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-4 py-3 text-[13px] text-[#ff8a8a]"
        >
          {error}
        </p>
      ) : null}

      {savedNote && !dirty ? (
        <p className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-[13px] text-white">
          {savedNote}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Section
            id="prefooter"
            title="Prefooter logo"
            description="Shown centered above the footer on every page."
          >
            <ImageField
              label="Logo"
              value={form.logo}
              onChange={(logo) =>
                setForm((current) => (current ? { ...current, logo } : current))
              }
              onUploadingChange={uploadHandlers.onUploadingChange}
              onError={uploadHandlers.onError}
              previewClassName="aspect-[247/266] w-28"
              showAlt={false}
              hint="Use a transparent-background PNG or WebP. The footer gradient shows behind it."
              required
            />

            <div className={adminLabel}>
              <span>
                Opacity <span className="text-accent">*</span>
              </span>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={form.opacity}
                  onChange={(event) => updateOpacity(Number(event.target.value))}
                  aria-label="Prefooter logo opacity"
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
                  aria-label="Prefooter logo opacity percent"
                  className={cn(adminInput, "h-10 w-20 shrink-0 text-center")}
                />
                <span className="shrink-0 text-[13px] tabular-nums text-mist">%</span>
              </div>
              <Hint>0% hides the logo; 100% is fully opaque.</Hint>
            </div>
          </Section>
        </div>

        <aside className="order-first flex min-w-0 flex-col gap-4 xl:order-none xl:sticky xl:top-6 xl:max-h-[calc(100dvh-3rem)] xl:self-start xl:overflow-y-auto xl:pr-1">
          <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
                <Eye size={12} strokeWidth={1.75} />
                Live preview
              </span>
              <span className="text-[10px] text-white/30">Updates as you edit</span>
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
              <p className="mt-2 text-center text-[11px] text-white/45">
                Opacity {percent}%
              </p>
            </div>
          </div>

          <div className={cn(adminPanel, "p-5")}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Prefooter
            </p>
            <p className="mt-3 text-[13px] text-body">
              {updatedAt
                ? `Last saved ${formatDate(updatedAt)}.`
                : "Using the default logo — not saved yet."}
            </p>
            <p className="mt-2 text-[12px] text-white/45">
              {dirty ? "You have unsaved changes." : "Changes publish immediately on save."}
            </p>
          </div>
        </aside>
      </div>
    </form>
  );
}
