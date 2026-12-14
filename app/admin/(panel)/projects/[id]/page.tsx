import { Suspense } from "react";
import { EditProject } from "./edit-project";

export const instant = false;

export default function EditProjectPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-[14px] text-white/40">
          Loading project…
        </div>
      }
    >
      <EditProject />
    </Suspense>
  );
}
