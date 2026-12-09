import { projects } from "../../src/content/projects";
import { escapeRegExp, expect, isSameDocument, markDocument, test } from "./fixtures";

const h1 = (page: import("@playwright/test").Page) =>
  page.getByRole("heading", { level: 1 });

test("homepage renders the hero and links to every project", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Umar Ihtesham Portfolio");
  await expect(h1(page)).toHaveText("Umar Ihtesham");
  for (const project of projects) {
    await expect(page.locator(`main a[href="/projects/${project.slug}"]`).first()).toBeAttached();
  }
});

for (const project of projects) {
  test(`home → ${project.slug} → home uses client-side navigation`, async ({ page }) => {
    await page.goto("/");
    await markDocument(page);

    await page.locator(`main a[href="/projects/${project.slug}"]`).first().click();
    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(h1(page)).toHaveText(project.title);
    await expect(page).toHaveTitle(new RegExp(`^${escapeRegExp(project.title)}`));

    await page.getByRole("link", { name: "All projects" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
    await expect(h1(page)).toHaveText("Umar Ihtesham");
    await expect(page.locator("#projects")).toBeInViewport();

    expect(await isSameDocument(page), "should not trigger a full page reload").toBe(true);
  });
}

test("browser back and forward restore the right pages", async ({ page }) => {
  const [first] = projects;
  await page.goto("/");
  await page.locator(`main a[href="/projects/${first.slug}"]`).first().click();
  await expect(h1(page)).toHaveText(first.title);

  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(h1(page)).toHaveText("Umar Ihtesham");

  await page.goForward();
  await expect(page).toHaveURL(`/projects/${first.slug}`);
  await expect(h1(page)).toHaveText(first.title);
});

test('"Next project" links cycle through every case study', async ({ page }) => {
  await page.goto(`/projects/${projects[0].slug}`);
  await markDocument(page);

  for (let i = 1; i <= projects.length; i++) {
    const next = projects[i % projects.length];
    await page.getByRole("link", { name: /Next project/ }).click();
    await expect(page).toHaveURL(`/projects/${next.slug}`);
    await expect(h1(page)).toHaveText(next.title);
  }
  expect(await isSameDocument(page)).toBe(true);
});

for (const [label, hash] of [
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const) {
  test(`header "${label}" link works from a case study`, async ({ page }) => {
    await page.goto(`/projects/${projects[1].slug}`);

    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`/${hash}$`));
    await expect(page.locator(hash)).toBeInViewport();
  });
}

test("site name in the header returns home", async ({ page }) => {
  await page.goto(`/projects/${projects[2].slug}`);
  await page.getByRole("banner").getByRole("link", { name: "Umar Ihtesham" }).click();
  await expect(page).toHaveURL("/");
  await expect(h1(page)).toHaveText("Umar Ihtesham");
});

test("pages are served with security headers", async ({ request }) => {
  for (const path of ["/", `/projects/${projects[0].slug}`]) {
    const headers = (await request.get(path)).headers();
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    expect(headers["x-frame-options"], path).toBe("DENY");
    expect(headers["content-security-policy"], path).toContain("frame-ancestors 'none'");
    expect(headers["permissions-policy"], path).toContain("camera=()");
  }
});

test("external profile links open safely in a new tab", async ({ page }) => {
  await page.goto("/");
  const external = page.locator('a[href^="http"]');
  const count = await external.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const link = external.nth(i);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
  await expect(page.locator('a[href="https://github.com/Umar-iht654"]').first()).toBeAttached();
  await expect(page.locator('a[href="https://www.linkedin.com/in/umariht654/"]').first()).toBeAttached();
});
