import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { RootShell } from "@/app/RootShell";
import { AdminAuthProvider } from "@/components/admin/AdminAuthProvider";

export const metadata: Metadata = {
  title: "Admin — iCreator",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#020c13",
  colorScheme: "dark",
};

async function DynamicMarker() {
  await connection();
  return null;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RootShell lang="en">
      <AdminAuthProvider>
        <Suspense fallback={null}>
          <DynamicMarker />
        </Suspense>
        {children}
      </AdminAuthProvider>
    </RootShell>
  );
}
