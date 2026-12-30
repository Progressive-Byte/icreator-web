"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";

/**
 * Next.js keeps a page and its state alive after leaving it. A "new" form would then come back
 * holding the record it just created, and overwrite it. This starts it again on every visit.
 */
export function FreshOnReturn({ children }: { children: ReactNode }) {
  const [visit, setVisit] = useState(0);
  // The cleanup runs when the page is hidden, not only when it is removed.
  useEffect(() => () => setVisit((count) => count + 1), []);
  return <Fragment key={visit}>{children}</Fragment>;
}
