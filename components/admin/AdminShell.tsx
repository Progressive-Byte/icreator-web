"use client";

import {
  Briefcase,
  FolderKanban,
  Home,
  Inbox,
  Info,
  LayoutDashboard,
  LogOut,
  Sparkles,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAdminAuth } from "./AdminAuthProvider";

const navigation = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/homepage", label: "Homepage", icon: Home, exact: false },
  { href: "/admin/how-we-work", label: "How we work", icon: Workflow, exact: false },
  { href: "/admin/about", label: "About", icon: Info, exact: false },
  { href: "/admin/prefooter", label: "Prefooter", icon: Sparkles, exact: false },
  { href: "/admin/services", label: "Services", icon: Briefcase, exact: false },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, exact: false },
  { href: "/admin/messages", label: "Messages", icon: Inbox, exact: false },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const { user, signOut } = useAdminAuth();

  return (
    <div className="min-h-dvh bg-navy text-mist">
      <div className="flex min-h-dvh w-full flex-col lg:flex-row">
        <aside className="border-b border-white/[0.08] px-5 py-5 lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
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

          <nav className="mt-7 flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {navigation.map((item) => {
              const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors",
                    active
                      ? "bg-white/[0.08] text-white"
                      : "text-body hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  <Icon size={17} strokeWidth={1.75} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 hidden border-t border-white/[0.08] pt-5 lg:block">
            <p className="truncate text-[13px] font-medium text-white">{user?.name}</p>
            <p className="truncate text-[12px] text-white/50">{user?.email}</p>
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
    </div>
  );
}
