import type { Page } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { expect, test } from "./fixtures";

const viewports = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

const routes = ["/", ...projects.map((p) => `/projects/${p.slug}`)];

async function horizontalOverflow(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

test.describe("no horizontal overflow on any page", () => {
  for (const vp of viewports) {
    test(`${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of routes) {
        await page.goto(route);
        expect(await horizontalOverflow(page), `overflow on ${route}`).toBeLessThanOrEqual(0);
        const nav = page.getByRole("navigation", { name: "Main" });
        for (const label of ["Projects", "About", "Contact"]) {
          await expect(nav.getByRole("link", { name: label }), `${label} on ${route}`).toBeVisible();
        }
      }
    });
  }
});

test.describe("homepage layout", () => {
  const cards = (page: Page) => page.locator("article").filter({ has: page.locator("h3") });

  test('"More projects" cards stack on mobile and sit side by side on desktop', async ({ page }) => {
    const cardSlugs = projects.filter((p) => p.display === "card").map((p) => p.slug);
    expect(cardSlugs.length).toBe(2);
    const cardFor = (slug: string) =>
      cards(page).filter({ has: page.locator(`h3 a[href="/projects/${slug}"]`) });

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    let a = (await cardFor(cardSlugs[0]).boundingBox())!;
    let b = (await cardFor(cardSlugs[1]).boundingBox())!;
    expect(Math.abs(a.x - b.x)).toBeLessThan(2);
    expect(b.y).toBeGreaterThan(a.y + a.height - 1);

    await page.setViewportSize({ width: 1440, height: 900 });
    a = (await cardFor(cardSlugs[0]).boundingBox())!;
    b = (await cardFor(cardSlugs[1]).boundingBox())!;
    expect(Math.abs(a.y - b.y)).toBeLessThan(2);
    expect(b.x).toBeGreaterThan(a.x + a.width - 1);
  });

  test("flagship project is fully visible on first load (desktop)", async ({ page }) => {
    // Regression: a scroll-linked fade used to leave it nearly transparent.
    await page.setViewportSize({ width: 1350, height: 940 });
    await page.goto("/");
    const flagship = page.locator("#projects article").first();
    await expect(flagship).toBeInViewport();
    await expect(flagship).toHaveCSS("opacity", "1");
    await expect(flagship.getByRole("heading", { level: 3 })).toBeVisible();
  });
});

test.describe("scroll reveal", () => {
  for (const route of ["/", `/projects/${projects[0].slug}`]) {
    test(`every section on ${route} ends fully visible after scrolling`, async ({ page }) => {
      await page.goto(route);
      const sections = page.locator(".reveal");
      const count = await sections.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const section = sections.nth(i);
        await section.scrollIntoViewIfNeeded();
        await expect(section).toHaveCSS("opacity", "1");
        await expect(section).not.toHaveClass(/reveal-pending/);
      }
    });
  }

  test("nothing is hidden when the visitor prefers reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".reveal-pending")).toHaveCount(0);
    for (const section of await page.locator(".reveal").all()) {
      await expect(section).toHaveCSS("opacity", "1");
    }
  });
});

test.describe("case-study layout", () => {
  const route = `/projects/${projects[0].slug}`;

  test("architecture diagram scrolls inside its frame on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);

    const frame = page.locator("figure > div.overflow-x-auto").first();
    await frame.scrollIntoViewIfNeeded();
    const { scrollWidth, clientWidth } = await frame.evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
    }));
    expect(scrollWidth).toBeGreaterThan(clientWidth);
    await expect(page.getByText("Scroll sideways to see the full diagram.").first()).toBeVisible();
  });

  test("diagram fits without scrolling on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route);
    const frame = page.locator("figure > div.overflow-x-auto").first();
    const fits = await frame.evaluate((el) => el.scrollWidth <= el.clientWidth);
    expect(fits).toBe(true);
    await expect(page.getByText("Scroll sideways to see the full diagram.").first()).toBeHidden();
  });

  test('"On this page" sidebar is desktop-only', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    await expect(page.getByRole("navigation", { name: "On this page" })).toBeHidden();

    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  });
});
