import Image from "next/image";
import type { Project } from "@/content/types";

/**
 * Large 16:10 preview frame. Shows the project screenshot when
 * `project.preview.src` is set, otherwise a plain typographic placeholder
 * (no fake UI) until real screenshots are added.
 */
export function ProjectPreview({
  project,
  loading = "lazy",
  sizes = "(min-width: 1152px) 1088px, 100vw",
  interactive = true,
  compact = false,
}: {
  project: Project;
  /**
   * - "lcp": the page's LCP image on every viewport; preloaded in <head> and
   *   fetched with high priority.
   * - "eager": above the fold on some viewports; not lazy-loaded, default priority.
   * - "lazy": below the fold (default).
   */
  loading?: "lcp" | "eager" | "lazy";
  sizes?: string;
  interactive?: boolean;
  /** Smaller placeholder typography for half-width cards. */
  compact?: boolean;
}) {
  const { preview } = project;
  const placeholderNote =
    project.status === "In progress"
      ? "In development · screenshots to follow"
      : "Screenshot coming soon";
  const hover = interactive
    ? "transition-colors duration-300 group-hover:border-line-strong"
    : "";

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-surface ${hover}`}
    >
      {preview.src ? (
        <Image
          src={preview.src}
          alt={preview.alt}
          fill
          {...(loading === "lcp"
            ? { preload: true, fetchPriority: "high" as const }
            : { loading })}
          sizes={sizes}
          className={`object-cover object-top ${
            interactive
              ? "transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              : ""
          }`}
        />
      ) : (
        <div
          role="img"
          aria-label={`${project.title}: ${placeholderNote.toLowerCase()}`}
          className={`absolute inset-0 flex flex-col justify-between ${
            compact ? "p-5 sm:p-6" : "p-5 sm:p-8"
          }`}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {project.context}
          </span>
          <div>
            <p
              className={`max-w-[18ch] font-semibold tracking-tight text-fg/85 ${
                compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl"
              }`}
            >
              {project.title}
            </p>
            {!compact && (
              <p className="mt-3 hidden font-mono text-xs text-muted sm:block">
                {project.stack.join("  ·  ")}
              </p>
            )}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {placeholderNote}
          </span>
        </div>
      )}
    </div>
  );
}
