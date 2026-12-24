"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contentLinks, pageLinks } from "@/components/admin/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminError, adminPanel } from "@/components/admin/styles";
import { getAdminStats } from "@/lib/api/admin";
import { cn, formatDate } from "@/lib/utils";
import type { AdminStats } from "@/types";

export function DashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getAdminStats()
      .then((result) => {
        if (active) setStats(result);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Messages could not be loaded.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const unread = stats?.messages.new ?? 0;

  return (
    <>
      <PageHeader title="What would you like to edit?" />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[...pageLinks, ...contentLinks].map(({ href, label, icon: Icon, description }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              adminPanel,
              "flex items-center gap-4 p-4 transition-colors hover:border-white/30 hover:bg-white/[0.06]",
            )}
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Icon size={20} strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-medium text-white">{label}</span>
              <span className="mt-0.5 block text-[13px] text-white/60">{description}</span>
            </span>
            <ChevronRight size={16} strokeWidth={1.75} className="text-white/50" />
          </Link>
        ))}
      </div>

      <section className={cn(adminPanel, "mt-8 overflow-hidden")}>
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <h2 className="text-[17px] font-medium text-white">
            Latest messages
            {unread > 0 ? <span className="ml-2 text-[14px] text-accent">{unread} new</span> : null}
          </h2>
          <Link href="/admin/messages" className="text-[13px] font-medium text-accent hover:text-white">
            View all
          </Link>
        </div>

        {error ? (
          <p role="alert" className={cn(adminError, "m-4")}>
            {error}
          </p>
        ) : !stats ? (
          <p className="px-5 py-10 text-[14px] text-white/60">Loading…</p>
        ) : stats.recentMessages.length === 0 ? (
          <p className="px-5 py-10 text-[14px] text-white/60">
            No messages yet. Anything sent from the contact form appears here.
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.08]">
            {stats.recentMessages.map((message) => (
              <li key={message._id}>
                <Link
                  href={`/admin/messages?selected=${message._id}`}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-[14px] font-medium text-white">{message.name}</span>
                      {message.status === "new" ? <StatusBadge status={message.status} /> : null}
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-white/60">{message.subject}</span>
                  </span>
                  <span className="shrink-0 text-[13px] text-white/60">{formatDate(message.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
