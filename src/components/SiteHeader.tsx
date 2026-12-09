import Link from "next/link";
import { site } from "@/content/site";
import { GitHubIcon } from "./icons";
import { Container } from "./ui";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight text-fg"
        >
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden text-muted transition-colors hover:text-fg sm:block"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
        </nav>
      </Container>
    </header>
  );
}
