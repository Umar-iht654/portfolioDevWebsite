import Image from "next/image";
import type { CaseStudySection as Section } from "@/content/types";
import { diagrams } from "../diagrams";

function DiagramKey() {
  const items = [
    { label: "Application component", cls: "bg-bg border-line-strong" },
    { label: "Data store", cls: "bg-accent-soft border-accent/45" },
    { label: "External / client", cls: "bg-surface border-line-strong border-dashed" },
  ];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-muted">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span aria-hidden className={`h-3 w-4 rounded-[3px] border ${item.cls}`} />
          {item.label}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span
          aria-hidden
          className="grid size-4 place-items-center rounded-full border border-accent text-[9px] font-semibold text-accent"
        >
          1
        </span>
        Step in the walkthrough
      </li>
    </ul>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function sectionId(section: Section) {
  return slugify(section.title);
}

function Intro({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="mt-4 leading-relaxed text-muted">{text}</p>;
}

export function CaseStudySection({ section }: { section: Section }) {
  return (
    <section
      id={sectionId(section)}
      aria-labelledby={`${sectionId(section)}-h`}
      className="reveal border-t border-line pt-8"
    >
      <h2
        id={`${sectionId(section)}-h`}
        className="text-2xl font-semibold tracking-tight"
      >
        {section.title}
      </h2>
      <SectionBody section={section} />
    </section>
  );
}

function SectionBody({ section }: { section: Section }) {
  switch (section.kind) {
    case "text":
      return (
        <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-muted">
          {section.body.map((p, i) => (
            <p key={i} className={i === 0 ? "text-fg" : ""}>
              {p}
            </p>
          ))}
        </div>
      );

    case "list":
      return (
        <>
          <Intro text={section.intro} />
          <ul className="mt-5 space-y-3">
            {section.items.map((item) => (
              <li
                key={item}
                className="relative pl-6 text-[17px] leading-relaxed text-fg"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-[0.7em] h-px w-3 bg-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        </>
      );

    case "definitions":
      return (
        <>
          <Intro text={section.intro} />
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {section.items.map((item) => (
              <div
                key={item.term}
                className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6"
              >
                <dt className="font-medium">{item.term}</dt>
                <dd className="leading-relaxed text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </>
      );

    case "flow":
      return (
        <>
          <Intro text={section.intro} />
          <div
            className={`mt-6 grid gap-10 ${
              section.flows.length > 1 ? "md:grid-cols-2" : ""
            }`}
          >
            {section.flows.map((flow) => (
              <div key={flow.name}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {flow.name}
                </h3>
                <ol className="mt-4 border-l border-line-strong">
                  {flow.steps.map((step, i) => (
                    <li key={step} className="relative py-2.5 pl-7">
                      <span
                        aria-hidden
                        className="absolute -left-[4.5px] top-[1.05rem] size-2 rounded-full border border-accent bg-bg"
                      />
                      <span className="mr-3 font-mono text-xs text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </>
      );

    case "diagram": {
      const { component: Diagram, minWidth } = diagrams[section.diagram];
      return (
        <>
          <Intro text={section.intro} />
          <figure className="mt-6">
            <div className="overflow-x-auto rounded-lg border border-line bg-bg">
              <div className="p-4 sm:p-6" style={{ minWidth }}>
                <Diagram />
              </div>
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted sm:hidden">
              Scroll sideways to see the full diagram.
            </p>
            <figcaption className="mt-4">
              <DiagramKey />
            </figcaption>
          </figure>
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {section.steps.map((step, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 py-3.5">
                <span
                  aria-hidden
                  className="mt-0.5 grid size-5 place-items-center rounded-full border border-accent font-mono text-[10px] font-semibold text-accent"
                >
                  {i + 1}
                </span>
                <p className="leading-relaxed text-muted">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </>
      );
    }

    case "gallery":
      return (
        <>
          <Intro text={section.intro} />
          <div className="mt-6 space-y-10">
            {section.images.map((img) => (
              <figure key={img.src}>
                <div className="overflow-hidden rounded-lg border border-line bg-surface">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1024px) 768px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      );

    case "challenges":
      return (
        <ol className="mt-6 divide-y divide-line border-y border-line">
          {section.items.map((item, i) => (
            <li key={item.problem} className="grid gap-2 py-5 sm:grid-cols-[2.5rem_1fr]">
              <span className="font-mono text-xs leading-7 text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-medium leading-snug">{item.problem}</p>
                <p className="mt-1.5 leading-relaxed text-muted">{item.solution}</p>
              </div>
            </li>
          ))}
        </ol>
      );
  }
}
