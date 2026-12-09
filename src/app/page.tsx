import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { FeaturedProject } from "@/components/home/FeaturedProject";
import { Hero } from "@/components/home/Hero";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ProjectRow } from "@/components/home/ProjectRow";
import { Container, SectionHeading } from "@/components/ui";
import { projects } from "@/content/projects";

export default function HomePage() {
  const featured = projects.filter((p) => p.display === "featured");
  const rows = projects.filter((p) => p.display === "row");
  const cards = projects.filter((p) => p.display === "card");

  return (
    <>
      <Hero />

      <section id="projects" aria-labelledby="flagship-heading" className="pt-8">
        <Container>
          <SectionHeading index="01" title="Flagship project" id="flagship-heading" />
          {featured.map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
        </Container>
      </section>

      <section aria-labelledby="selected-heading" className="pt-24 sm:pt-32">
        <Container>
          <SectionHeading index="02" title="Selected projects" id="selected-heading" />
          <div className="mt-12 space-y-20 sm:space-y-28">
            {rows.map((project, i) => (
              <ProjectRow key={project.slug} project={project} flip={i % 2 === 1} />
            ))}
          </div>

          {cards.length > 0 && (
            <div className="mt-20 sm:mt-28">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                More projects
              </h3>
              <div className="mt-8 grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-14">
                {cards.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <About />
      <Contact />
    </>
  );
}
