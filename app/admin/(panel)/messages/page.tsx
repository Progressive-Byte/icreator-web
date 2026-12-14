import { Suspense } from "react";
import { MessagesInbox } from "@/components/admin/MessagesInbox";

export const instant = false;

export default function AdminMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[320px] items-center justify-center text-[13px] text-white/40">
          Loading inbox…
        </div>
      }
    >
      <MessagesInbox />
    </Suspense>
  );
}
