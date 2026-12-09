import Link from "next/link";
import type { Project } from "@/content/types";
import { ProjectPreview } from "../ProjectPreview";
import { StackList, StatusBadge, TextLink } from "../ui";

/** Large preview with text beside it. Alternates sides on desktop. */
export function ProjectRow({
  project,
  flip = false,
}: {
  project: Project;
  flip?: boolean;
}) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Link
        href={href}
        aria-label={`${project.title} case study`}
        className={`group block lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <ProjectPreview
          project={project}
          sizes="(min-width: 1024px) 620px, 100vw"
        />
      </Link>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="font-mono text-xs text-muted">{project.period}</span>
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          {project.context}
        </p>
        <h3 className="mt-2 text-3xl font-semibold tracking-[-0.025em] sm:text-[2.125rem] sm:leading-tight">
          <Link href={href} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{project.tagline}</p>
        {project.outcome && (
          <p className="mt-3 text-sm font-medium text-fg">{project.outcome}</p>
        )}
        <div className="mt-5">
          <StackList items={project.stack} />
        </div>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
          <TextLink href={href}>Case study</TextLink>
          {project.links.github && (
            <TextLink href={project.links.github} external>
              Source
            </TextLink>
          )}
        </div>
      </div>
    </article>
  );
}
