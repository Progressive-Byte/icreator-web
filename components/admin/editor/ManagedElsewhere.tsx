import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Points to the editor of something this page shows but does not own. The links end the sentence. */
export function ManagedElsewhere({
  links,
  children,
}: {
  links: { href: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <p className="rounded-lg border border-white/[0.1] px-4 py-3 text-[13px] leading-[1.5] text-white/70">
      {children}{" "}
      {links.map((link, index) => (
        <Fragment key={link.href}>
          {index > 0 ? " or " : null}
          <Link href={link.href} className="font-medium text-accent hover:underline">
            {link.label}
          </Link>
        </Fragment>
      ))}
      .
    </p>
  );
}
