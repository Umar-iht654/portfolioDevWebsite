import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../icons";
import { Container, SectionHeading } from "../ui";

export function Contact() {
  const links = [
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      icon: MailIcon,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "in/umariht654",
      href: site.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: "GitHub",
      value: "Umar-iht654",
      href: site.github,
      icon: GitHubIcon,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      <Container>
        <SectionHeading index="04" title="Contact" id="contact-heading" />
        <div className="reveal mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Get in touch.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              I&apos;m interested in graduate software engineering roles in the
              UK. Whether it&apos;s about a role, a project or anything here,
              email is the best way to reach me.
            </p>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-5 lg:self-end">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors"
                >
                  <span className="flex items-center gap-3 text-muted transition-colors group-hover:text-fg">
                    <Icon className="size-4" />
                    <span className="text-sm">{label}</span>
                  </span>
                  <span className="truncate text-[15px] text-fg transition-colors group-hover:text-accent">
                    {value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
