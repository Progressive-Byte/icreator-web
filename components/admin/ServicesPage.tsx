"use client";

import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { refreshServices } from "@/app/admin/(panel)/services/actions";
import { PageHeader } from "@/components/admin/PageHeader";
import { adminInput, adminPanel, adminTableCell, adminTableHead } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
import { deleteAdminService, listAdminServices } from "@/lib/api/admin";
import { cn, formatDate } from "@/lib/utils";
import type { Paginated, ServiceRecord } from "@/types";

export function ServicesPage() {
  const [data, setData] = useState<Paginated<ServiceRecord> | null>(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const requestKey = `${debouncedQuery}\u0000${page}`;
  const loading = loadedKey !== requestKey;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let active = true;

    listAdminServices({ q: debouncedQuery, page, pageSize: 20 })
      .then((result) => {
        if (active) {
          setData(result);
          setError(null);
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load services.");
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
  }, [debouncedQuery, page, requestKey]);

  async function handleDelete(service: ServiceRecord) {
    if (!window.confirm(`Delete "${service.title}"? This cannot be undone.`)) {
      return;
    }

    setDeletingId(service._id);

    try {
      await deleteAdminService(service._id);
      try {
        await refreshServices();
      } catch (refreshError) {
        console.error("Service deleted, but cache refresh failed.", refreshError);
      }

      if (data && data.items.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        setData((current) =>
          current
            ? {
                ...current,
                items: current.items.filter((item) => item._id !== service._id),
                total: Math.max(current.total - 1, 0),
              }
            : current,
        );
      }
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete the service.");
    } finally {
      setDeletingId(null);
    }
  }

  const totalPages = data ? Math.max(Math.ceil(data.total / data.pageSize), 1) : 1;

  return (
    <>
      <PageHeader
        title="Services"
        description="Create, edit and remove the services stored in MongoDB."
        action={
          <Link
            href="/admin/services/new"
            className={buttonStyles({
              variant: "cta",
              size: "md",
              className: "h-10 gap-2 text-[13px]",
            })}
          >
            <Plus size={16} strokeWidth={2} />
            New service
          </Link>
        }
      />

      <div className="mb-4 flex items-center gap-3">
        <div className="relative w-full max-w-sm">
          <Search
            size={16}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search services…"
            className={cn(adminInput, "pl-9")}
            aria-label="Search services"
          />
        </div>
        {data ? <span className="text-[13px] text-white/40">{data.total} total</span> : null}
      </div>

      {error ? (
        <p className="mb-4 rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-4 py-3 text-[13px] text-[#ff8a8a]">
          {error}
        </p>
      ) : null}

      <div className={cn(adminPanel, "overflow-hidden")}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className={adminTableHead}>Service</th>
                <th className={adminTableHead}>Order</th>
                <th className={adminTableHead}>Tone</th>
                <th className={adminTableHead}>Updated</th>
                <th className={cn(adminTableHead, "text-right")}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && !data ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-[13px] text-white/40">
                    Loading services…
                  </td>
                </tr>
              ) : data && data.items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <p className="text-[13px] text-white/40">
                      {query ? "No services match that search." : "No services yet."}
                    </p>
                    {!query ? (
                      <Link
                        href="/admin/services/new"
                        className={buttonStyles({
                          variant: "cta",
                          size: "md",
                          className: "mt-4 h-10 text-[13px]",
                        })}
                      >
                        Create your first service
                      </Link>
                    ) : null}
                  </td>
                </tr>
              ) : (
                data?.items.map((service) => (
                  <tr
                    key={service._id}
                    className="border-b border-white/[0.06] last:border-0 hover:bg-white/[0.02]"
                  >
                    <td className={adminTableCell}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-[#05070C]">
                          {service.art ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={service.art}
                              alt=""
                              className="h-full w-full object-contain p-1 mix-blend-screen"
                            />
                          ) : (
                            <span className="text-[10px] uppercase tracking-wide text-white/30">
                              None
                            </span>
                          )}
                        </span>
                        <span className="min-w-0">
                          <Link
                            href={`/admin/services/${service._id}`}
                            className="block truncate text-[14px] font-medium text-white hover:text-accent"
                          >
                            {service.title}
                          </Link>
                          <span className="mt-0.5 block truncate text-[12px] text-white/40">
                            /services/{service.slug}
                            {service.shortTitle ? ` · ${service.shortTitle}` : ""}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className={cn(adminTableCell, "tabular-nums")}>{service.order}</td>
                    <td className={cn(adminTableCell, "capitalize text-[13px] text-white/60")}>
                      {service.tone}
                    </td>
                    <td className={cn(adminTableCell, "text-[13px] text-white/50")}>
                      {formatDate(service.updatedAt)}
                    </td>
                    <td className={cn(adminTableCell, "text-right")}>
                      <div className="inline-flex items-center gap-1">
                        <Link
                          href={`/admin/services/${service._id}`}
                          className="rounded-md p-2 text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white"
                          aria-label={`Edit ${service.title}`}
                        >
                          <Pencil size={16} strokeWidth={1.75} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => void handleDelete(service)}
                          disabled={deletingId === service._id}
                          className="rounded-md p-2 text-white/50 transition-colors hover:bg-[#ff8a8a]/10 hover:text-[#ff8a8a] disabled:opacity-40"
                          aria-label={`Delete ${service.title}`}
                        >
                          <Trash2 size={16} strokeWidth={1.75} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[12px] text-white/40">
            {data ? `Page ${data.page} of ${totalPages}` : " "}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(current - 1, 1))}
              disabled={page <= 1 || loading}
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "h-9 px-4 text-[13px]",
              })}
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
              disabled={page >= totalPages || loading}
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "h-9 px-4 text-[13px]",
              })}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
