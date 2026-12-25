"use client";

import type { ComponentProps } from "react";
import { useT } from "./LocaleProvider";

type LabelledProps = ComponentProps<"section"> & { as?: "section" | "nav"; label: string };

/** A landmark whose label is an interface text, for components used on the server and the client. */
export function Labelled({ as: Tag = "section", label, ...props }: LabelledProps) {
  return <Tag aria-label={useT()(label)} {...props} />;
}
