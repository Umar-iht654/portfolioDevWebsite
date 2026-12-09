import { about } from "@/content/profile";
import { Container, SectionHeading } from "../ui";

const label =
  "font-mono text-[11px] uppercase tracking-[0.14em] text-muted";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeading index="03" title="About" id="about-heading" />

        <div className="reveal mt-10 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 text-lg leading-relaxed text-fg lg:col-span-7">
            {about.bio.map((p, i) => (
              <p key={i} className={i === 0 ? "" : "text-muted"}>
                {p}
              </p>
            ))}
          </div>

          <div className="space-y-10 lg:col-span-5 lg:pl-4">
            <div>
              <h3 className={label}>Education</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {about.education.map((e) => (
                  <li key={e.qualification} className="py-4">
                    <p className="font-medium leading-snug">{e.qualification}</p>
                    <p className="mt-1 text-sm text-muted">{e.institution}</p>
                    <p className="mt-2 flex flex-wrap justify-between gap-x-4 font-mono text-xs text-muted">
                      <span>{e.period}</span>
                      <span className="text-fg">{e.detail}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={label}>Certifications</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {about.certifications.map((c) => (
                  <li key={c.title} className="py-4">
                    <p className="flex flex-wrap justify-between gap-x-4 font-medium leading-snug">
                      {c.title}
                      <span className="font-mono text-xs font-normal leading-6 text-muted">
                        {c.period}
                      </span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {c.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="reveal mt-20">
          <h3 className="text-2xl font-semibold tracking-tight">Technical skills</h3>
          <dl className="mt-8 grid gap-x-12 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {about.skills.map((group) => (
              <div key={group.area}>
                <dt className={label}>{group.area}</dt>
                <dd className="mt-3 text-[15px] leading-7 text-fg">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
