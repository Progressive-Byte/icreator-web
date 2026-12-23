"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { adminError } from "@/components/admin/styles";
import { buttonStyles } from "@/components/ui/Button";

/** Loads a record once, then renders its editor. */
export function LoadRecord<T>({
  load,
  children,
}: {
  load: () => Promise<T>;
  children: (record: T) => ReactNode;
}) {
  const [record, setRecord] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const loadRef = useRef(load);

  useEffect(() => {
    let active = true;

    loadRef.current()
      .then((result) => {
        if (active) setRecord(result);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "This page could not be loaded.");
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  if (record) return children(record);
  if (!error) return <p className="py-10 text-[14px] text-white/60">Loading…</p>;

  return (
    <div role="alert" className={adminError}>
      <p>{error}</p>
      <button
        type="button"
        onClick={() => {
          setError(null);
          setAttempt((value) => value + 1);
        }}
        className={buttonStyles({ variant: "secondary", size: "md", className: "mt-3 h-9 px-4 text-[13px]" })}
      >
        Try again
      </button>
    </div>
  );
}
