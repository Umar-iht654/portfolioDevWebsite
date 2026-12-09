import Link from "next/link";
import type { ReactNode } from "react";
import type { ProjectStatus } from "@/content/types";
import { ArrowRight, ArrowUpRight } from "./icons";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/** Numbered section label, e.g. "01 — Flagship project". */
export function SectionHeading({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="flex items-baseline gap-4 border-t border-line pt-5">
      <span className="font-mono text-xs text-accent">{index}</span>
      <h2
        id={id}
        className="font-mono text-xs uppercase tracking-[0.14em] text-muted"
      >
        {title}
      </h2>
    </div>
  );
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const dot =
    status === "Live"
      ? "bg-live"
      : status === "In progress"
        ? "bg-accent"
        : "bg-line-strong";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
      <span className={`size-1.5 rounded-full ${dot}`} aria-hidden />
      {status}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "secondary",
  external,
}: ButtonProps) {
  const base =
    "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-fg text-bg hover:bg-accent"
      : "border border-line-strong text-fg hover:border-fg";
  const icon = external ? (
    <ArrowUpRight className="size-4" />
  ) : (
    <ArrowRight className="size-4" />
  );

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={`${base} ${styles}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {external && icon}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
      {icon}
    </Link>
  );
}

/** Small inline link with an arrow, used under project descriptions. */
export function TextLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls =
    "group/link inline-flex items-center gap-1.5 text-sm font-medium text-fg underline decoration-line-strong underline-offset-[5px] transition-colors hover:decoration-accent hover:text-accent";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <ArrowUpRight className="size-3.5 transition-transform group-hover/link:-translate-y-px group-hover/link:translate-x-px" />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  );
}

export function StackList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-muted">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-3">
          {i > 0 && (
            <span className="text-line-strong" aria-hidden>
              /
            </span>
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}
