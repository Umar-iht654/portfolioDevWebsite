import type { CSSProperties } from "react";
import { hero } from "@/content/profile";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { Button, Container } from "../ui";

const delay = (ms: string) => ({ "--delay": ms }) as CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-20 pb-16 sm:pt-28 sm:pb-20">
      <Container>
        <p className="intro font-mono text-xs uppercase tracking-[0.14em] text-accent">
          {hero.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="intro mt-6 text-5xl font-semibold tracking-[-0.04em] text-fg sm:text-7xl lg:text-[5.5rem] lg:leading-[0.95]"
          style={delay("60ms")}
        >
          {site.name}
        </h1>
        <p
          className="intro mt-6 max-w-3xl text-2xl leading-snug tracking-tight text-fg sm:text-[2rem]"
          style={delay("120ms")}
        >
          {hero.statement}
        </p>
        <p
          className="intro mt-5 max-w-2xl text-lg leading-relaxed text-muted"
          style={delay("180ms")}
        >
          {hero.intro}
        </p>

        <div
          className="intro mt-10 flex flex-wrap items-center gap-3"
          style={delay("240ms")}
        >
          <Button href="/#projects" variant="primary">
            View projects
          </Button>
          <Button href={`mailto:${site.email}`}>Get in touch</Button>
          <div className="ml-1 flex items-center gap-1">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg"
            >
              <GitHubIcon className="size-5" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg"
            >
              <LinkedInIcon className="size-5" />
            </a>
          </div>
        </div>

        <dl
          className="intro mt-16 grid gap-6 border-t border-line pt-6 sm:mt-20 sm:grid-cols-3 sm:gap-8"
          style={delay("300ms")}
        >
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {fact.label}
              </dt>
              <dd className="mt-2 text-[15px] leading-snug text-fg">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
