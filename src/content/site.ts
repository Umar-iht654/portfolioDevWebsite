function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Umar Ihtesham",
  role: "Software Engineer",
  /** Set NEXT_PUBLIC_SITE_URL once the portfolio has its own domain. */
  url: resolveSiteUrl(),
  description:
    "Umar Ihtesham — software engineer and MSc Advanced Data Science & AI student at the University of Liverpool, building full-stack, cloud and applied AI systems.",
  email: "umarihtesham84@gmail.com",
  github: "https://github.com/Umar-iht654",
  linkedin: "https://www.linkedin.com/in/umariht654/",
} as const;
