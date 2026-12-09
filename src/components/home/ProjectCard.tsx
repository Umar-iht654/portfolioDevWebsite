import Link from "next/link";
import type { Project } from "@/content/types";
import { ProjectPreview } from "../ProjectPreview";
import { StackList, StatusBadge, TextLink } from "../ui";

/** Compact half-width card for secondary projects, shown two per row. */
export function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;
  const inProgress = project.status === "In progress";

  return (
    <article className="reveal flex flex-col">
      <Link href={href} aria-label={`${project.title} case study`} className="group block">
        <ProjectPreview
          project={project}
          compact
          sizes="(min-width: 1024px) 520px, (min-width: 640px) 50vw, 100vw"
        />
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={project.status} />
        <span className="font-mono text-xs text-muted">{project.period}</span>
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
        {project.context}
        {project.credit && <span className="text-muted"> · {project.credit}</span>}
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
        <Link href={href} className="transition-colors hover:text-accent">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-muted">{project.tagline}</p>
      {inProgress && (
        <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-fg">
          Currently in active development. No live demo yet.
        </p>
      )}
      <div className="mt-5">
        <StackList items={project.stack} />
      </div>
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-7">
        <TextLink href={href}>
          {inProgress ? "Progress & scope" : "Case study"}
        </TextLink>
        {project.links.github && (
          <TextLink href={project.links.github} external>
            Source
          </TextLink>
        )}
      </div>
    </article>
  );
}
