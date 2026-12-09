import type { Page } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { expect, test } from "./fixtures";

/**
 * The site has no manual toggle: it follows the visitor's system
 * light/dark preference. These tests make sure that theme is applied
 * correctly and stays consistent across navigation, reloads and the 404 page.
 */
const tokens = {
  light: { bg: "rgb(251, 250, 249)", fg: "rgb(23, 22, 26)", colorScheme: "light" },
  dark: { bg: "rgb(17, 16, 19)", fg: "rgb(236, 235, 239)", colorScheme: "dark" },
} as const;

type Scheme = keyof typeof tokens;

async function expectTheme(page: Page, scheme: Scheme) {
  const t = tokens[scheme];
  await expect(page.locator("body")).toHaveCSS("background-color", t.bg);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("color", t.fg);
  await expect(page.locator("html")).toHaveCSS("color-scheme", t.colorScheme);
}

for (const scheme of ["light", "dark"] as const) {
  test.describe(`${scheme} system theme`, () => {
    test.use({
      colorScheme: scheme,
      allowedConsoleMessages: [/status of 404/],
      allowedHttpErrors: [/\/projects\/not-a-real-project$/],
    });

    test("is applied and persists across navigation, reload and 404", async ({ page }) => {
      await page.goto("/");
      await expectTheme(page, scheme);

      // Client-side navigation into a case study and on to the next one
      await page.locator(`main a[href="/projects/${projects[0].slug}"]`).first().click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[0].title);
      await expectTheme(page, scheme);

      await page.getByRole("link", { name: /Next project/ }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[1].title);
      await expectTheme(page, scheme);

      // Full reload
      await page.reload();
      await expectTheme(page, scheme);

      // Back home, then the 404 page
      await page.getByRole("link", { name: "All projects" }).click();
      await expectTheme(page, scheme);

      await page.goto("/projects/not-a-real-project");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
      await expectTheme(page, scheme);
    });

    test("architecture diagrams use the theme's colours", async ({ page }) => {
      await page.goto(`/projects/${projects[0].slug}`);
      const svg = page.getByRole("img", { name: "StatusWatch architecture" });
      await svg.scrollIntoViewIfNeeded();
      // The first <text> in a node uses the fg token via a Tailwind fill class.
      await expect(svg.locator("text.fill-fg").first()).toHaveCSS("fill", tokens[scheme].fg);
    });
  });
}

test("switches live when the system theme changes, without a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expectTheme(page, "light");

  await page.emulateMedia({ colorScheme: "dark" });
  await expectTheme(page, "dark");

  // Still dark after a client-side navigation
  await page.locator(`main a[href="/projects/${projects[0].slug}"]`).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[0].title);
  await expectTheme(page, "dark");
});

test("declares a browser theme-color for both schemes", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.locator('meta[name="theme-color"][media="(prefers-color-scheme: light)"]'),
  ).toHaveAttribute("content", "#fbfaf9");
  await expect(
    page.locator('meta[name="theme-color"][media="(prefers-color-scheme: dark)"]'),
  ).toHaveAttribute("content", "#111013");
});
