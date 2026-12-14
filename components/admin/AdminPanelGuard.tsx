"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { AdminShell } from "./AdminShell";
import { useAdminAuth } from "./AdminAuthProvider";

export function AdminPanelGuard({ children }: { children: ReactNode }) {
  const { user, ready } = useAdminAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) {
      router.replace("/admin/login");
    }
  }, [ready, user, router]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-navy text-[14px] text-body">
        Checking your session…
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
