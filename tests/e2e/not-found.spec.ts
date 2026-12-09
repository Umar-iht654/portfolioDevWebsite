import { expect, test } from "./fixtures";

// The browser logs every 404 document as a console error; that's expected here.
test.use({
  allowedConsoleMessages: [/status of 404/],
  allowedHttpErrors: [/\/(projects\/not-a-real-project|projects\/statuswatch\/extra|definitely-missing)$/],
});

const unknownUrls = [
  "/projects/not-a-real-project", // unknown case-study slug
  "/projects/statuswatch/extra", // nested path under a real project
  "/definitely-missing", // unknown top-level route
];

for (const url of unknownUrls) {
  test(`${url} returns a real 404 with the not-found page`, async ({ page }) => {
    const response = await page.goto(url);

    expect(response?.status()).toBe(404);
    await expect(page).toHaveURL(url);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

    // Site chrome is still there so visitors can recover.
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });
}

test('"Back to home" on the 404 page returns to the homepage', async ({ page }) => {
  await page.goto("/projects/not-a-real-project");
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Umar Ihtesham");
});

test("known case studies are never 404s", async ({ request }) => {
  for (const slug of ["statuswatch", "lecture-video-retrieval", "crm-system", "flex"]) {
    const response = await request.get(`/projects/${slug}`);
    expect(response.status(), slug).toBe(200);
  }
});
