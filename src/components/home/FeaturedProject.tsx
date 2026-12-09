import Link from "next/link";
import type { Project } from "@/content/types";
import { ProjectPreview } from "../ProjectPreview";
import { Button, StackList, StatusBadge } from "../ui";

export function FeaturedProject({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="reveal mt-10">
      <Link
        href={href}
        className="group block"
        aria-label={`${project.title} case study`}
      >
        <ProjectPreview project={project} loading="eager" />
      </Link>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs text-muted">{project.period}</span>
          </div>
          <h3 className="mt-5 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            <Link href={href} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h3>
          <p className="mt-4 text-xl leading-snug tracking-tight text-fg">
            {project.tagline}
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={href} variant="primary">
              Read case study
            </Button>
            {project.links.live && (
              <Button href={project.links.live} external>
                Live site
              </Button>
            )}
            {project.links.github && (
              <Button href={project.links.github} external>
                Source
              </Button>
            )}
          </div>
        </div>

        <dl className="grid content-start gap-6 border-line lg:col-span-5 lg:border-l lg:pl-12">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Context
            </dt>
            <dd className="mt-2 text-[15px]">
              {project.context}
              {project.credit && (
                <span className="block text-muted">{project.credit}</span>
              )}
            </dd>
          </div>
          {project.links.live && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Deployed at
              </dt>
              <dd className="mt-2 text-[15px]">
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line-strong underline-offset-[5px] transition-colors hover:text-accent hover:decoration-accent"
                >
                  {project.links.live.replace(/^https?:\/\//, "")}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Stack
            </dt>
            <dd className="mt-3">
              <StackList items={project.stack} />
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
