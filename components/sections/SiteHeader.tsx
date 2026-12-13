import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/seo";

const links = [
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm uppercase tracking-[0.2em] transition-colors hover:text-accent"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm text-muted">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
