"use client";

import { CircleAlert, CircleCheck, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type Toast = { id: number; kind: "error" | "success"; message: string };

const DURATION = { error: 9000, success: 4000 };
const none: Toast[] = [];
let toasts = none;
let nextId = 1;
const listeners = new Set<() => void>();

function update(next: Toast[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

function show(kind: Toast["kind"], message: string) {
  // Repeating a message replaces the old copy instead of stacking up.
  const others = toasts.filter((toast) => toast.message !== message);
  update([...others.slice(-2), { id: nextId++, kind, message }]);
}

const dismiss = (id: number) => update(toasts.filter((toast) => toast.id !== id));

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const toast = {
  error: (message: string) => show("error", message),
  success: (message: string) => show("success", message),
  clear: () => update(none),
};

export function Toaster() {
  const items = useSyncExternalStore(
    subscribe,
    () => toasts,
    () => none,
  );

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:left-auto sm:right-6 sm:bottom-6">
      {items.map((item) => (
        <ToastCard key={item.id} toast={item} />
      ))}
    </div>
  );
}

function ToastCard({ toast: { id, kind, message } }: { toast: Toast }) {
  const [paused, setPaused] = useState(false);
  const Icon = kind === "error" ? CircleAlert : CircleCheck;

  useEffect(() => {
    if (paused) return;
    // Longer messages stay as long as errors, so there is time to read them.
    const timer = setTimeout(() => dismiss(id), message.length > 80 ? DURATION.error : DURATION[kind]);
    return () => clearTimeout(timer);
  }, [id, kind, message, paused]);

  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn(
        "pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-[#0f1b25] py-3 pl-4 pr-2 text-[14px] leading-[1.45] text-white shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:w-[380px]",
        kind === "error" ? "border-[#ff8a8a]/50" : "border-[#5fd39a]/50",
      )}
    >
      <Icon
        size={18}
        strokeWidth={1.75}
        className={cn("mt-px shrink-0", kind === "error" ? "text-[#ff8a8a]" : "text-[#5fd39a]")}
      />
      <p className="min-w-0 flex-1 break-words">{message}</p>
      <button
        type="button"
        onClick={() => dismiss(id)}
        aria-label="Dismiss"
        className="-my-1 rounded-md p-1.5 text-white/60 transition-colors hover:text-white"
      >
        <X size={15} strokeWidth={2} />
      </button>
    </div>
  );
}
