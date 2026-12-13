import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AccentTextProps = {
  children: ReactNode;
  className?: string;
};

export function AccentText({ children, className }: AccentTextProps) {
  return <em className={cn("italic text-accent", className)}>{children}</em>;
}
