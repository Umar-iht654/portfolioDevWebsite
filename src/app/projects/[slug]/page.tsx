import type { Metadata, ResolvingMetadata } from "next";
import { sharedOpenGraph } from "@/app/shared-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CaseStudySection,
  sectionId,
} from "@/components/case-study/CaseStudySection";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Button, Container, StatusBadge } from "@/components/ui";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/projects/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  // Setting `openGraph`/`twitter` here replaces the layout's objects, so carry
  // over the shared fields and the site's generated preview image.
  const { openGraph: parentOpenGraph, twitter: parentTwitter } = await parent;
  const url = `/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: url },
    openGraph: {
      ...sharedOpenGraph,
      title: project.title,
      description: project.tagline,
      url,
      images: parentOpenGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
      images: parentTwitter?.images,
    },
  };
}

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-muted";

/**
 * Only the slugs returned by generateStaticParams exist; every other
 * /projects/* URL is answered with the static 404 page at the routing level.
 */
export const dynamicParams = false;

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { term: "Timeline", value: project.period },
    {
      term: "Context",
      value: project.context,
      sub: project.credit,
    },
    { term: "Status", value: <StatusBadge status={project.status} /> },
    ...(project.outcome ? [{ term: "Outcome", value: project.outcome }] : []),
  ];

  return (
    <article>
      <header className="pt-12 pb-12 sm:pt-16">
        <Container>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4" />
            All projects
          </Link>

          <p className="intro mt-12 font-mono text-xs uppercase tracking-[0.14em] text-accent">
            Case study · {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="intro mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.035em] sm:text-6xl sm:leading-[1.02]">
            {project.title}
          </h1>
          <p className="intro mt-6 max-w-3xl text-xl leading-snug tracking-tight text-muted sm:text-2xl">
            {project.tagline}
          </p>

          {(project.links.live || project.links.github) && (
            <div className="intro mt-8 flex flex-wrap gap-3">
              {project.links.live && (
                <Button href={project.links.live} variant="primary" external>
                  Visit live site
                </Button>
              )}
              {project.links.github && (
                <Button
                  href={project.links.github}
                  variant={project.links.live ? "secondary" : "primary"}
                  external
                >
                  View source on GitHub
                </Button>
              )}
            </div>
          )}

          {project.progressNote && (
            <div
              role="note"
              className="mt-10 max-w-3xl rounded-lg border border-line bg-accent-soft px-5 py-4"
            >
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                Work in progress
              </p>
              <p className="mt-2 leading-relaxed text-fg">{project.progressNote}</p>
            </div>
          )}

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.term}>
                <dt className={label}>{m.term}</dt>
                <dd className="mt-2 text-[15px] leading-snug">
                  {m.value}
                  {"sub" in m && m.sub && (
                    <span className="block text-muted">{m.sub}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <Container>
        <ProjectPreview project={project} loading="lcp" interactive={false} />
      </Container>

      <Container className="mt-16 grid gap-12 pb-24 sm:mt-20 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="space-y-10 lg:sticky lg:top-24">
            <nav aria-label="On this page" className="hidden lg:block">
              <p className={label}>On this page</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {project.caseStudy.map((s) => (
                  <li key={s.title}>
                    <a
                      href={`#${sectionId(s)}`}
                      className="text-muted transition-colors hover:text-fg"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className={label}>Tech stack</p>
              <dl className="mt-4 space-y-4 text-sm">
                {project.techStack.map((group) => (
                  <div key={group.area}>
                    <dt className="text-muted">{group.area}</dt>
                    <dd className="mt-0.5 leading-relaxed">
                      {group.items.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl space-y-14 lg:col-span-8 xl:col-span-9">
          {project.caseStudy.map((section) => (
            <CaseStudySection key={section.title} section={section} />
          ))}
        </div>
      </Container>

      <Container className="pb-24">
        <Link
          href={`/projects/${next.slug}`}
          className="group flex flex-col gap-2 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className={label}>Next project</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
              {next.title}
            </p>
          </div>
          <ArrowRight className="size-6 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
        </Link>
      </Container>
    </article>
  );
}
