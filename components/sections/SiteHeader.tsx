import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/seo";

const links = [
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-navy/80 backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          className="text-nav font-semibold tracking-tight text-white transition-colors hover:text-accent"
        >
          {siteConfig.name}
        </Link>
        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-6 text-nav text-body sm:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className={buttonStyles({ size: "md" })}>
            Start a project
          </a>
        </div>
      </Container>
    </header>
  );
}
