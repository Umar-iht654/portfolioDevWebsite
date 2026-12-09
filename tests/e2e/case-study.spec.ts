import type { Locator, Page } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { escapeRegExp, expect, test } from "./fixtures";

async function expectImageLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
    .toBe(true);
}

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

for (const project of projects) {
  test.describe(`${project.title} case study`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/projects/${project.slug}`);
    });

    test("renders header, metadata and every section", async ({ page }) => {
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
      await expect(page.getByText(project.tagline, { exact: true }).first()).toBeVisible();

      const header = page.locator("article > header");
      await expect(header.getByText(project.period, { exact: true })).toBeVisible();
      await expect(header.getByText(project.status, { exact: true })).toBeVisible();

      for (const section of project.caseStudy) {
        await expect(
          page.getByRole("heading", { level: 2, name: section.title, exact: true }),
        ).toBeAttached();
      }

      // Page metadata
      await expect(page).toHaveTitle(new RegExp(`^${escapeRegExp(project.title)} · Umar Ihtesham$`));
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`/projects/${project.slug}$`),
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", project.title);
    });

    test("links to source and live demo where available", async ({ page }) => {
      const header = page.locator("article > header");
      if (project.links.github) {
        const github = header.locator(`a[href="${project.links.github}"]`);
        await expect(github).toBeVisible();
        await expect(github).toHaveAttribute("target", "_blank");
        await expect(github).toHaveAttribute("rel", /noopener/);
      }
      if (project.links.live) {
        await expect(header.locator(`a[href="${project.links.live}"]`)).toBeVisible();
      } else {
        await expect(header.getByRole("link", { name: /live site/i })).toHaveCount(0);
      }
    });

    test("shows the screenshot or an honest placeholder", async ({ page }) => {
      if (project.preview.src) {
        const img = page.getByRole("img", { name: project.preview.alt, exact: true });
        await expectImageLoaded(img);
        // The hero screenshot is the LCP image: it must be preloaded at high priority.
        await expect(img).toHaveAttribute("fetchpriority", "high");
      } else {
        await expect(
          page.getByRole("img", { name: new RegExp(`^${escapeRegExp(project.title)}: `) }),
        ).toBeVisible();
      }
    });

    test("every image has alt text and loads", async ({ page }) => {
      for (const img of await page.locator("main img").all()) {
        await expect(img).toHaveAttribute("alt", /\S/);
        await expectImageLoaded(img);
      }
    });

    test('"On this page" links jump to their sections (desktop)', async ({ page }) => {
      test.skip(!isDesktop(page), "sidebar is desktop-only");
      const toc = page.getByRole("navigation", { name: "On this page" });
      for (const section of project.caseStudy) {
        await toc.getByRole("link", { name: section.title, exact: true }).click();
        await expect(
          page.getByRole("heading", { level: 2, name: section.title, exact: true }),
        ).toBeInViewport();
      }
    });
  });
}

for (const project of projects) {
  for (const section of project.caseStudy) {
    if (section.kind !== "diagram") continue;

    test(`${project.title}: architecture diagram and walkthrough`, async ({ page }) => {
      await page.goto(`/projects/${project.slug}`);
      const container = page.locator(`section#${section.title.toLowerCase()}`);
      const diagram = container.getByRole("img").first();
      await diagram.scrollIntoViewIfNeeded();
      await expect(diagram).toBeVisible();
      // Short accessible name, with the full explanation as the description.
      await expect(diagram).toHaveAccessibleName(/^[\w ]+ architecture$/i);
      await expect(diagram).toHaveAccessibleDescription(/\S{20,}|(\S+\s+){10,}/);

      // One numbered marker in the SVG per walkthrough step, in order.
      const markers = diagram.locator("circle + text");
      await expect(markers).toHaveCount(section.steps.length);
      await expect(container.locator("ol > li")).toHaveCount(section.steps.length);
      for (const [i, step] of section.steps.entries()) {
        await expect(container.locator("ol > li").nth(i)).toContainText(step);
      }
    });
  }
}

test("StatusWatch screenshot gallery shows every image with a caption", async ({ page }) => {
  const statuswatch = projects.find((p) => p.slug === "statuswatch")!;
  const gallery = statuswatch.caseStudy.find((s) => s.kind === "gallery");
  if (gallery?.kind !== "gallery") throw new Error("StatusWatch gallery missing");

  await page.goto("/projects/statuswatch");
  const figures = page.locator("section#screenshots figure");
  await expect(figures).toHaveCount(gallery.images.length);
  for (const [i, image] of gallery.images.entries()) {
    const figure = figures.nth(i);
    await expectImageLoaded(figure.getByRole("img", { name: image.alt, exact: true }));
    await expect(figure.locator("figcaption")).toHaveText(image.caption);
  }
});

test.describe("in-progress project (CRM)", () => {
  const crm = projects.find((p) => p.status === "In progress")!;

  test("case study clearly states it is a work in progress", async ({ page }) => {
    await page.goto(`/projects/${crm.slug}`);
    const note = page.getByRole("note");
    await expect(note).toContainText("Work in progress");
    await expect(note).toContainText(crm.progressNote!);
    await expect(page.locator("article > header").getByText("In progress", { exact: true })).toBeVisible();
  });

  test("homepage card flags it as in development", async ({ page }) => {
    await page.goto("/");
    const card = page.locator("article").filter({ has: page.locator(`h3 a[href="/projects/${crm.slug}"]`) });
    await expect(card).toContainText("Currently in active development. No live demo yet.");
    await expect(card.getByRole("link", { name: "Progress & scope" })).toBeVisible();
  });
});
