import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { AdminAuthProvider } from "@/components/admin/AdminAuthProvider";

export const metadata: Metadata = {
  title: "Admin — iCreator",
  robots: { index: false, follow: false },
};

async function DynamicMarker() {
  await connection();
  return null;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminAuthProvider>
      <Suspense fallback={null}>
        <DynamicMarker />
      </Suspense>
      {children}
    </AdminAuthProvider>
  );
}
