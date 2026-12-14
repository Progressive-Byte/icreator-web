import type { ReactNode } from "react";
import { AdminPanelGuard } from "@/components/admin/AdminPanelGuard";

export const instant = false;

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return <AdminPanelGuard>{children}</AdminPanelGuard>;
}
