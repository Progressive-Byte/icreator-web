import { Suspense } from "react";
import { EditService } from "./edit-service";

export const instant = false;

export default function EditServicePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-[14px] text-white/40">
          Loading service…
        </div>
      }
    >
      <EditService />
    </Suspense>
  );
}
