"use client";

import { Archive, Mail, Search, Trash2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminInput, adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import {
  deleteAdminMessage,
  getAdminMessage,
  getAdminStats,
  listAdminMessages,
  updateMessageStatus,
} from "@/lib/api/admin";
import { cn, formatDate } from "@/lib/utils";
import type { AdminStats, ContactMessage, MessageStatus, Paginated } from "@/types";

type Filter = MessageStatus | "all";

const tabs: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "archived", label: "Archived" },
];

const statusActions: MessageStatus[] = ["new", "read", "archived"];

function normalizeStatus(value: string | null): Filter {
  return value === "new" || value === "read" || value === "archived" ? value : "all";
}

export function MessagesInbox() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<Filter>(() => normalizeStatus(searchParams?.get("status") ?? null));
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Paginated<ContactMessage> | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(() => searchParams?.get("selected") ?? null);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [busy, setBusy] = useState<MessageStatus | "delete" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  const requestKey = `${status}\u0000${debouncedQuery}\u0000${page}\u0000${refresh}`;
  const loading = loadedKey !== requestKey;
  const detailLoading = Boolean(selectedId) && selected?._id !== selectedId;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let active = true;

    getAdminStats()
      .then((result) => {
        if (active) {
          setStats(result);
        }
      })
      .catch(() => {
        /* stats are optional */
      });

    return () => {
      active = false;
    };
  }, [refresh]);

  useEffect(() => {
    let active = true;

    listAdminMessages({ status, q: debouncedQuery, page, pageSize: 20 })
      .then((result) => {
        if (active) {
          setData(result);
          setError(null);
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load messages.");
        }
      })
      .finally(() => {
        if (active) {
          setLoadedKey(requestKey);
        }
      });

    return () => {
      active = false;
    };
  }, [status, debouncedQuery, page, refresh, requestKey]);

  useEffect(() => {
    if (!selectedId) {
      return;
    }

    let active = true;

    getAdminMessage(selectedId)
      .then((message) => {
        if (active) {
          setSelected(message);
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load the message.");
          setSelectedId(null);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedId]);

  useEffect(() => {
    if (!selected || selected.status !== "new") {
      return;
    }

    const id = selected._id;

    updateMessageStatus(id, "read")
      .then((updated) => {
        setSelected((current) => (current && current._id === id ? updated : current));
        setData((current) =>
          current
            ? {
                ...current,
                items: current.items.map((item) => (item._id === id ? updated : item)),
              }
            : current,
        );
        setStats((current) =>
          current
            ? {
                ...current,
                messages: {
                  ...current.messages,
                  new: Math.max(current.messages.new - 1, 0),
                  read: current.messages.read + 1,
                },
              }
            : current,
        );
      })
      .catch(() => {
        /* keep the message open even if the read flag fails */
      });
  }, [selected]);

  async function changeStatus(message: ContactMessage, next: MessageStatus) {
    setBusy(next);
    setError(null);

    try {
      const updated = await updateMessageStatus(message._id, next);
      setSelected(updated);
      setData((current) =>
        current
          ? {
              ...current,
              items: current.items.map((item) => (item._id === updated._id ? updated : item)),
            }
          : current,
      );
      setRefresh((current) => current + 1);
    } catch (statusError) {
      setError(statusError instanceof Error ? statusError.message : "Could not update the message.");
    } finally {
      setBusy(null);
    }
  }

  async function removeMessage(message: ContactMessage) {
    if (!window.confirm(`Delete the enquiry from ${message.name}? This cannot be undone.`)) {
      return;
    }

    setBusy("delete");
    setError(null);

    try {
      await deleteAdminMessage(message._id);
      setSelected(null);
      setSelectedId(null);

      if (data && data.items.length === 1 && page > 1) {
        setPage((current) => current - 1);
      }

      setRefresh((current) => current + 1);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete the message.");
    } finally {
      setBusy(null);
    }
  }

  function countFor(value: Filter) {
    if (!stats) {
      return null;
    }

    return value === "all" ? stats.messages.total : stats.messages[value];
  }

  const totalPages = data ? Math.max(Math.ceil(data.total / data.pageSize), 1) : 1;

  return (
    <>
      <PageHeader
        title="Messages"
        description="Every enquiry submitted through the contact form, stored in MongoDB."
      />

      {error ? (
        <p className="mb-4 rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-4 py-3 text-[13px] text-[#ff8a8a]">
          {error}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className={cn(adminPanel, "flex flex-col overflow-hidden")}>
          <div className="border-b border-white/[0.08] p-3">
            <div className="flex flex-wrap gap-1.5">
              {tabs.map((tab) => {
                const active = status === tab.value;
                const count = countFor(tab.value);

                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => {
                      setStatus(tab.value);
                      setPage(1);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors",
                      active
                        ? "border-transparent bg-white text-ink"
                        : "border-white/[0.12] text-body hover:border-white/25 hover:text-white",
                    )}
                  >
                    {tab.label}
                    {count !== null ? (
                      <span className={cn("tabular-nums", active ? "text-ink/50" : "text-white/35")}>
                        {count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="relative mt-3">
              <Search
                size={15}
                strokeWidth={1.75}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, email, text…"
                className={cn(adminInput, "h-10 pl-9 text-[13px]")}
                aria-label="Search messages"
              />
            </div>
          </div>

          <div className="min-h-[240px] flex-1 overflow-y-auto lg:max-h-[calc(100vh-320px)]">
            {loading && !data ? (
              <p className="px-4 py-12 text-center text-[13px] text-white/40">Loading messages…</p>
            ) : data && data.items.length === 0 ? (
              <div className="px-4 py-12 text-center">
                <Mail size={22} strokeWidth={1.5} className="mx-auto text-white/25" />
                <p className="mt-3 text-[13px] text-white/40">
                  {debouncedQuery
                    ? "No messages match that search."
                    : status === "all"
                      ? "No enquiries yet."
                      : `No ${status} messages.`}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-white/[0.06]">
                {data?.items.map((message) => {
                  const active = message._id === selectedId;

                  return (
                    <li key={message._id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(message._id)}
                        className={cn(
                          "flex w-full flex-col gap-1.5 px-4 py-3 text-left transition-colors",
                          active ? "bg-white/[0.07]" : "hover:bg-white/[0.03]",
                        )}
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="truncate text-[13px] font-medium text-white">
                            {message.name}
                          </span>
                          <span className="shrink-0 text-[11px] text-white/35">
                            {formatDate(message.createdAt)}
                          </span>
                        </span>
                        <span className="flex items-center gap-2">
                          <span className="truncate text-[12px] text-body">{message.subject}</span>
                          {message.status === "new" ? (
                            <StatusBadge status="new" className="shrink-0" />
                          ) : null}
                        </span>
                        <span className="line-clamp-1 text-[12px] text-white/35">
                          {message.message}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] px-3 py-2.5">
            <span className="text-[11px] text-white/35">
              {data ? `${data.total} message${data.total === 1 ? "" : "s"}` : " "}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(current - 1, 1))}
                disabled={page <= 1 || loading}
                className={buttonStyles({
                  variant: "secondary",
                  size: "md",
                  className: "h-8 px-3 text-[12px]",
                })}
              >
                Prev
              </button>
              <span className="px-1 text-[11px] tabular-nums text-white/40">
                {data ? `${data.page}/${totalPages}` : "–"}
              </span>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
                disabled={page >= totalPages || loading}
                className={buttonStyles({
                  variant: "secondary",
                  size: "md",
                  className: "h-8 px-3 text-[12px]",
                })}
              >
                Next
              </button>
            </div>
          </div>
        </section>

        <section className={cn(adminPanel, "min-h-[420px] p-5 sm:p-6")}>
          {detailLoading ? (
            <div className="flex h-full min-h-[320px] items-center justify-center text-[13px] text-white/40">
              Loading message…
            </div>
          ) : selected ? (
            <div className="flex h-full flex-col">
              <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={selected.status} />
                  {selected.intent ? (
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-white/50">
                      {selected.intent}
                    </span>
                  ) : null}
                  {selected.service ? (
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-white/50">
                      {selected.service}
                    </span>
                  ) : null}
                </div>

                <h2 className="text-[20px] font-normal leading-snug text-white">
                  {selected.subject}
                </h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-body">
                  <span className="text-white">{selected.name}</span>
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-accent transition-colors hover:text-white"
                  >
                    {selected.email}
                  </a>
                  {selected.phone ? (
                    <a
                      href={`tel:${selected.phone.replace(/\s+/g, "")}`}
                      className="text-white/60 transition-colors hover:text-white"
                    >
                      {selected.phone}
                    </a>
                  ) : null}
                  {selected.company ? (
                    <span className="text-white/50">{selected.company}</span>
                  ) : null}
                </div>

                <p className="text-[12px] text-white/35">
                  Received {new Date(selected.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="flex-1 py-5">
                <p className="whitespace-pre-wrap break-words text-[14px] leading-[1.7] text-mist">
                  {selected.message}
                </p>

                <dl className="mt-6 grid gap-x-6 gap-y-2 text-[12px] sm:grid-cols-2">
                  {selected.timeframe ? (
                    <div className="flex justify-between gap-3 border-b border-white/[0.06] pb-2">
                      <dt className="text-white/40">Timeframe</dt>
                      <dd className="text-white/70">{selected.timeframe}</dd>
                    </div>
                  ) : null}
                  {selected.company ? (
                    <div className="flex justify-between gap-3 border-b border-white/[0.06] pb-2">
                      <dt className="text-white/40">Company</dt>
                      <dd className="text-right text-white/70">{selected.company}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-5">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Re: ${selected.subject}`,
                  )}`}
                  className={buttonStyles({
                    variant: "cta",
                    size: "md",
                    className: "h-9 gap-2 px-4 text-[12px] font-semibold",
                  })}
                >
                  <Mail size={14} strokeWidth={1.75} />
                  Reply by email
                </a>

                {statusActions
                  .filter((action) => action !== selected.status)
                  .map((action) => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => void changeStatus(selected, action)}
                      disabled={busy !== null}
                      className={buttonStyles({
                        variant: "secondary",
                        size: "md",
                        className: "h-9 gap-2 px-3 text-[12px] capitalize",
                      })}
                    >
                      {action === "archived" ? <Archive size={14} strokeWidth={1.75} /> : null}
                      Mark {action}
                    </button>
                  ))}

                <button
                  type="button"
                  onClick={() => void removeMessage(selected)}
                  disabled={busy !== null}
                  className="ml-auto inline-flex h-9 items-center gap-2 rounded-lg border border-[#ff8a8a]/30 px-3 text-[12px] font-medium text-[#ff8a8a] transition-colors hover:bg-[#ff8a8a]/10 disabled:opacity-40"
                >
                  <Trash2 size={14} strokeWidth={1.75} />
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <Mail size={26} strokeWidth={1.5} className="text-white/25" />
              <p className="mt-3 text-[14px] text-body">Select an enquiry to read it.</p>
              <p className="mt-1 text-[12px] text-white/35">
                New messages are marked as read when you open them.
              </p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
