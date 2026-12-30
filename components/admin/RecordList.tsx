"use client";

import { GripVertical, Plus, Search, Trash2 } from "lucide-react";
import { Reorder, useDragControls } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { move } from "@/components/admin/project-form/fields";
import { PageHeader } from "@/components/admin/PageHeader";
import { toast } from "@/components/admin/toast";
import { adminError, adminInput } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { Paginated } from "@/types";

type ListRecord = { _id: string; title: string; order?: number };

type RecordListProps<T extends ListRecord> = {
  title: string;
  description: string;
  /** Singular, lower case: "project". */
  noun: string;
  basePath: string;
  /** Must be stable between renders. */
  load: (filters: { page: number; pageSize: number }) => Promise<Paginated<T>>;
  remove: (id: string) => Promise<unknown>;
  /** Leave out for lists that sort themselves; `orderNote` then says how. */
  saveOrder?: (id: string, order: number) => Promise<unknown>;
  orderNote?: string;
  refresh: () => Promise<void>;
  thumb: (record: T) => ReactNode;
  detail: (record: T) => ReactNode;
  /** Fills an empty list with what the site shows by default, so it can be edited. */
  starter?: { text: string; button: string; run: () => Promise<unknown> };
};

const PAGE_SIZE = 100;

async function loadAll<T extends ListRecord>(load: RecordListProps<T>["load"]) {
  const first = await load({ page: 1, pageSize: PAGE_SIZE });
  const items = [...first.items];
  for (let page = 2; items.length < first.total; page += 1) {
    const next = await load({ page, pageSize: PAGE_SIZE });
    if (next.items.length === 0) break;
    items.push(...next.items);
  }
  return items;
}

const orders = (records: ListRecord[]) =>
  new Map(records.map(({ _id, order = 0 }) => [_id, order]));

/** The projects, services and articles lists: search, open, delete, and drag into the site's order. */
export function RecordList<T extends ListRecord>({
  title,
  description,
  noun,
  basePath,
  load,
  remove,
  saveOrder,
  orderNote = "",
  refresh,
  thumb,
  detail,
  starter,
}: RecordListProps<T>) {
  const [starting, setStarting] = useState(false);
  const [items, setItems] = useState<T[] | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  /** The order values stored on the server, so only changed records are saved. */
  const stored = useRef(new Map<string, number>());
  const queue = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;

    loadAll(load)
      .then((records) => {
        if (!active) return;
        stored.current = orders(records);
        setItems(records);
      })
      .catch((loadError: unknown) => {
        if (active)
          setError(
            loadError instanceof Error ? loadError.message : "The list could not be loaded.",
          );
      });

    return () => {
      active = false;
    };
  }, [load]);

  async function handleStart() {
    if (!starter) return;
    setStarting(true);
    try {
      await starter.run();
      const records = await loadAll(load);
      stored.current = orders(records);
      setItems(records);
      await refresh().catch(() => undefined);
    } catch (startError) {
      toast.error(
        startError instanceof Error ? startError.message : `The ${noun}s could not be loaded.`,
      );
    } finally {
      setStarting(false);
    }
  }

  const showStarter = Boolean(starter) && items?.length === 0;

  function persist(next: T[]) {
    if (!saveOrder) return;
    queue.current = queue.current.then(async () => {
      const changed = next
        .map((record, index) => ({ id: record._id, order: index + 1 }))
        .filter(({ id, order }) => stored.current.has(id) && stored.current.get(id) !== order);
      if (changed.length === 0) return;

      setStatus("Saving order…");
      try {
        await Promise.all(
          changed.map(async ({ id, order }) => {
            await saveOrder(id, order);
            stored.current.set(id, order);
          }),
        );
        await refresh().catch(() => undefined);
        setStatus("Order saved");
      } catch {
        setStatus("");
        toast.error("The new order could not be saved. Reload the page and try again.");
      }
    });
  }

  function moveTo(from: number, to: number) {
    if (!items || to < 0 || to >= items.length) return;
    const next = move(items, from, to);
    setItems(next);
    persist(next);
  }

  async function handleDelete(record: T) {
    if (!window.confirm(`Delete “${record.title}”? This cannot be undone.`)) return;

    setDeletingId(record._id);
    try {
      await remove(record._id);
      stored.current.delete(record._id);
      setItems((current) => current?.filter((item) => item._id !== record._id) ?? null);
      await refresh().catch(() => undefined);
    } catch (deleteError) {
      toast.error(
        deleteError instanceof Error ? deleteError.message : `The ${noun} could not be deleted.`,
      );
    } finally {
      setDeletingId(null);
    }
  }

  const search = query.trim().toLowerCase();
  const visible = items?.filter((record) => record.title.toLowerCase().includes(search)) ?? [];

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        action={
          showStarter ? undefined : (
            <Link
              href={`${basePath}/new`}
              className={buttonStyles({
                variant: "cta",
                size: "md",
                className: "h-10 gap-2 text-[13px]",
              })}
            >
              <Plus size={16} strokeWidth={2} />
              New {noun}
            </Link>
          )
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="relative w-full max-w-sm">
          <Search
            size={16}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/55"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${noun}s`}
            aria-label={`Search ${noun}s`}
            className={cn(adminInput, "pl-9")}
          />
        </div>
        <p aria-live="polite" className="text-[13px] text-white/60">
          {status ||
            (!saveOrder
              ? orderNote
              : search
                ? "Clear the search to change the order."
                : "Drag to change the order on the site.")}
        </p>
      </div>

      {error ? (
        <p role="alert" className={cn(adminError, "mb-4")}>
          {error}
        </p>
      ) : null}

      {!items ? (
        error ? null : (
          <p className="py-10 text-[14px] text-white/60">Loading…</p>
        )
      ) : showStarter && starter ? (
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/[0.1] px-5 py-12 text-center">
          <p className="max-w-[460px] text-[14px] leading-[1.6] text-white/70">{starter.text}</p>
          <button
            type="button"
            onClick={() => void handleStart()}
            disabled={starting}
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className: "h-10 px-5 text-[13px]",
            })}
          >
            {starting ? "Loading…" : starter.button}
          </button>
        </div>
      ) : visible.length === 0 ? (
        <p className="rounded-2xl border border-white/[0.1] px-5 py-12 text-center text-[14px] text-white/60">
          {search
            ? `No ${noun}s match “${query.trim()}”.`
            : `No ${noun}s yet. Create the first one.`}
        </p>
      ) : (
        <Reorder.Group
          axis="y"
          values={visible}
          onReorder={(next: T[]) => {
            if (!search) setItems(next);
          }}
          className="flex flex-col gap-2"
        >
          {visible.map((record, index) => (
            <RecordRow
              key={record._id}
              record={record}
              href={`${basePath}/${record._id}`}
              sortable={Boolean(saveOrder) && !search}
              deleting={deletingId === record._id}
              thumb={thumb(record)}
              detail={detail(record)}
              onDrop={() => persist(items)}
              onStep={(step) => moveTo(index, index + step)}
              onDelete={() => void handleDelete(record)}
            />
          ))}
        </Reorder.Group>
      )}
    </>
  );
}

function RecordRow<T extends ListRecord>({
  record,
  href,
  sortable,
  deleting,
  thumb,
  detail,
  onDrop,
  onStep,
  onDelete,
}: {
  record: T;
  href: string;
  sortable: boolean;
  deleting: boolean;
  thumb: ReactNode;
  detail: ReactNode;
  onDrop: () => void;
  onStep: (step: -1 | 1) => void;
  onDelete: () => void;
}) {
  const controls = useDragControls();

  return (
    <Reorder.Item
      value={record}
      dragListener={false}
      dragControls={controls}
      onDragEnd={onDrop}
      className="relative flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0b151d] pr-2 transition-colors hover:border-white/25"
    >
      {sortable ? (
        <button
          type="button"
          onPointerDown={(event) => controls.start(event)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            onStep(event.key === "ArrowUp" ? -1 : 1);
          }}
          aria-label={`Move ${record.title}. Drag, or use the up and down arrow keys.`}
          className="cursor-grab touch-none self-stretch rounded-l-xl px-3 text-white/50 hover:text-white active:cursor-grabbing"
        >
          <GripVertical size={16} strokeWidth={1.75} />
        </button>
      ) : null}
      <Link
        href={href}
        draggable={false}
        className={cn("flex min-w-0 flex-1 items-center gap-4 py-2.5", !sortable && "pl-3")}
      >
        {thumb}
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-medium text-white">{record.title}</span>
          <span className="mt-0.5 block truncate text-[13px] text-white/60">{detail}</span>
        </span>
      </Link>
      <button
        type="button"
        onClick={onDelete}
        disabled={deleting}
        aria-label={`Delete ${record.title}`}
        title="Delete"
        className="rounded-md p-2.5 text-white/55 transition-colors hover:bg-[#ff8a8a]/10 hover:text-[#ff8a8a] disabled:opacity-40"
      >
        <Trash2 size={16} strokeWidth={1.75} />
      </button>
    </Reorder.Item>
  );
}
