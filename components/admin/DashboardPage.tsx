"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminPanel } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";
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
        if (active) {
          setStats(result);
        }
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load the dashboard.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: "Total enquiries", value: stats?.messages.total ?? 0, href: "/admin/messages" },
    { label: "New enquiries", value: stats?.messages.new ?? 0, href: "/admin/messages?status=new" },
    { label: "Projects", value: stats?.projects.total ?? 0, href: "/admin/projects" },
    { label: "Featured projects", value: stats?.projects.featured ?? 0, href: "/admin/projects" },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A quick read on enquiries and portfolio activity."
        action={
          <Link
            href="/admin/messages"
            className={buttonStyles({ variant: "secondary", size: "md", className: "h-10" })}
          >
            Open inbox
          </Link>
        }
      />

      {error ? (
        <p className="mb-5 rounded-lg border border-[#ff8a8a]/30 bg-[#ff8a8a]/10 px-4 py-3 text-[13px] text-[#ff8a8a]">
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className={cn(
              adminPanel,
              "group flex flex-col justify-between gap-6 p-5 transition-colors hover:border-white/20",
            )}
          >
            <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/45">
              {card.label}
            </span>
            <span className="flex items-end justify-between gap-3">
              <span className="text-[34px] font-normal leading-none tracking-[-0.03em] text-white tabular-nums">
                {stats ? card.value : "—"}
              </span>
              <ArrowUpRight
                size={17}
                strokeWidth={1.75}
                className="text-white/30 transition-colors group-hover:text-accent"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className={cn(adminPanel, "overflow-hidden")}>
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
            <h2 className="text-[15px] font-medium text-white">Recent enquiries</h2>
            <Link
              href="/admin/messages"
              className="text-[13px] font-medium text-accent transition-colors hover:text-white"
            >
              View all
            </Link>
          </div>

          {!stats ? (
            <p className="px-5 py-10 text-center text-[13px] text-white/40">Loading…</p>
          ) : stats.recentMessages.length === 0 ? (
            <p className="px-5 py-10 text-center text-[13px] text-white/40">
              No enquiries yet. Messages sent from the contact form will appear here.
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {stats.recentMessages.map((message) => (
                <li key={message._id}>
                  <Link
                    href={`/admin/messages?selected=${message._id}`}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-[14px] font-medium text-white">
                          {message.name}
                        </span>
                        <StatusBadge status={message.status} />
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] text-body">
                        {message.subject}
                      </span>
                    </span>
                    <span className="shrink-0 text-[12px] text-white/40">
                      {formatDate(message.createdAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={cn(adminPanel, "overflow-hidden")}>
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
            <h2 className="text-[15px] font-medium text-white">Recently updated projects</h2>
            <Link
              href="/admin/projects"
              className="text-[13px] font-medium text-accent transition-colors hover:text-white"
            >
              Manage
            </Link>
          </div>

          {!stats ? (
            <p className="px-5 py-10 text-center text-[13px] text-white/40">Loading…</p>
          ) : stats.recentProjects.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-[13px] text-white/40">No projects yet.</p>
              <Link
                href="/admin/projects/new"
                className={buttonStyles({
                  variant: "cta",
                  size: "md",
                  className: "mt-4 h-10 text-[13px]",
                })}
              >
                Create a project
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {stats.recentProjects.map((project) => (
                <li key={project._id}>
                  <Link
                    href={`/admin/projects/${project._id}`}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-medium text-white">
                        {project.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-white/40">
                        /{project.slug}
                      </span>
                    </span>
                    <span className="shrink-0 text-[12px] text-white/40">
                      {formatDate(project.updatedAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
