"use client";

import { ExternalLink, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getAdminStats } from "@/lib/api/admin";
import { cn } from "@/lib/utils";
import { useAdminAuth } from "./AdminAuthProvider";
import { Toaster } from "./toast";
import { contentLinks, overviewLinks, pageLinks } from "./navigation";

const groups = [
  { label: null, links: overviewLinks },
  { label: "Content", links: contentLinks },
  { label: "Pages", links: pageLinks },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const { user, signOut } = useAdminAuth();
  const [unread, setUnread] = useState(0);

  // Checked on every page change, so the count follows messages being read.
  useEffect(() => {
    let active = true;
    getAdminStats()
      .then((stats) => {
        if (active) setUnread(stats.messages.new);
      })
      .catch(() => {
        // The badge is a convenience; the pages report their own errors.
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-navy text-mist">
      <div className="flex min-h-dvh w-full flex-col lg:flex-row">
        <aside className="border-b border-white/[0.08] px-5 py-4 lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:overflow-y-auto lg:shrink-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/footer-logo.svg"
              alt="iCreator"
              width={1200}
              height={148}
              className="h-4 w-auto"
            />
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
              Admin
            </span>
          </Link>

          <nav
            aria-label="Admin"
            className="mt-6 flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-6 lg:overflow-visible"
          >
            {groups.map((group) => (
              <div
                key={group.label ?? "overview"}
                className="flex shrink-0 gap-1 lg:flex-col lg:gap-0.5"
              >
                {group.label ? (
                  <p className="hidden px-3 pb-1 text-[12px] font-medium text-white/55 lg:block">
                    {group.label}
                  </p>
                ) : null}
                {group.links.map(({ href, label, icon: Icon }) => {
                  const active =
                    pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));

                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-[14px] font-medium transition-colors",
                        active
                          ? "bg-white/[0.1] text-white"
                          : "text-body hover:bg-white/[0.05] hover:text-white",
                      )}
                    >
                      <Icon size={17} strokeWidth={1.75} />
                      {label}
                      {href === "/admin/messages" && unread > 0 ? (
                        <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[12px] font-semibold leading-none text-navy">
                          {unread}
                          <span className="sr-only"> new</span>
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="mt-6 hidden border-t border-white/[0.08] pt-5 lg:block">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-body transition-colors hover:text-white"
            >
              <ExternalLink size={15} strokeWidth={1.75} />
              Open website
            </a>
            <p className="truncate text-[13px] font-medium text-white">{user?.name}</p>
            <p className="truncate text-[12px] text-white/60">{user?.email}</p>
            <button
              type="button"
              onClick={signOut}
              className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-body transition-colors hover:text-white"
            >
              <LogOut size={15} strokeWidth={1.75} />
              Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
          <div className="w-full max-w-[1400px]">
            <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
              <p className="text-[13px] text-white/60">{user?.email}</p>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-body transition-colors hover:text-white"
              >
                <LogOut size={15} strokeWidth={1.75} />
                Sign out
              </button>
            </div>
            {children}
          </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
