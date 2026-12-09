import type { Page } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { expect, test } from "./fixtures";

/**
 * Link previews (LinkedIn, Slack, messaging apps) read Open Graph / Twitter
 * tags. Regression: case-study pages used to replace the layout's `openGraph`
 * and lost the preview image, site name, type and locale.
 */
const pages = [
  {
    path: "/",
    title: "Umar Ihtesham — Software Engineer",
    description: /software engineer and MSc Advanced Data Science/,
  },
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    title: p.title,
    description: p.tagline,
  })),
];

const meta = (page: Page, key: string) =>
  page.locator(`head meta[property="${key}"], head meta[name="${key}"]`).first();

for (const { path, title, description } of pages) {
  test(`${path} has a complete link preview`, async ({ page, request }) => {
    await page.goto(path);

    // Shared fields
    await expect(meta(page, "og:site_name")).toHaveAttribute("content", "Umar Ihtesham");
    await expect(meta(page, "og:type")).toHaveAttribute("content", "website");
    await expect(meta(page, "og:locale")).toHaveAttribute("content", "en_GB");

    // Page-specific fields
    await expect(meta(page, "og:title")).toHaveAttribute("content", title);
    await expect(meta(page, "og:description")).toHaveAttribute("content", description);
    await expect(meta(page, "twitter:card")).toHaveAttribute("content", "summary_large_image");
    await expect(meta(page, "twitter:title")).toHaveAttribute("content", title);

    // og:url matches the canonical URL
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBeTruthy();
    await expect(meta(page, "og:url")).toHaveAttribute("content", canonical!);

    // Preview image: absolute URL on the site's own origin, 1200×630, with alt text
    const ogImage = await meta(page, "og:image").getAttribute("content");
    const twitterImage = await meta(page, "twitter:image").getAttribute("content");
    expect(ogImage, "og:image").toBeTruthy();
    expect(twitterImage, "twitter:image").toBe(ogImage);
    const imageUrl = new URL(ogImage!);
    expect(imageUrl.origin).toBe(new URL(canonical!).origin);
    await expect(meta(page, "og:image:width")).toHaveAttribute("content", "1200");
    await expect(meta(page, "og:image:height")).toHaveAttribute("content", "630");
    await expect(meta(page, "og:image:alt")).toHaveAttribute("content", /\S/);

    // The image itself is served as a real 1200×630 PNG. Fetch its path from
    // the server under test (the URL's host is the configured site URL).
    const response = await request.get(imageUrl.pathname + imageUrl.search);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
    const png = await response.body();
    expect(png.subarray(1, 4).toString("ascii")).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });
}
