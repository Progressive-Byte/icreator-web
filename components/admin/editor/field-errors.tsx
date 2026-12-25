"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * Element ids of the fields a failed save pointed at. A field always marks its own problem with
 * `data-problem`, but only shows the message once its id is in here, so nobody sees errors while
 * still filling in the form. Fixing the field removes the message.
 */
export const FlaggedFields = createContext<ReadonlySet<string>>(new Set());

export function useFieldError(id: string, problem: string | null) {
  return useContext(FlaggedFields).has(id) ? problem : null;
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <span id={id} className="text-[13px] font-normal leading-[1.45] text-[#ff9d9d]">
      {children}
    </span>
  );
}

export const EMPTY = "Fill in this field.";

/** Format checks for optional or required values; an empty value is not their concern. */
const check = (pattern: RegExp, message: string) => (value: string) =>
  !value.trim() || pattern.test(value.trim()) ? null : message;

export const checkLink = check(
  /^(https?:\/\/|\/|#|mailto:|tel:)/i,
  "Start with https://, or use a page like /contact or a section like #book.",
);
export const checkEmail = check(
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  "Use an address like name@company.com.",
);
export const checkPhone = check(
  /^\+?[\d\s()-]{5,}$/,
  "Use digits, with the country code first: +852 1234 5678.",
);
export const checkFile = check(/^(https?:\/\/|\/)/i, "The link must start with https:// or /.");
export const checkColor = check(/^#[0-9a-f]{3,8}$/i, "Use a color code like #1872f8.");
export const checkSlug = check(
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  "Use only lowercase letters, numbers and hyphens.",
);
