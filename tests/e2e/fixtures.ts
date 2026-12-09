import { test as base, expect, type Page } from "@playwright/test";

type Options = {
  /** Console messages (errors/warnings) a test expects, e.g. a deliberate 404. */
  allowedConsoleMessages: RegExp[];
  /** Response URLs allowed to return 4xx/5xx. */
  allowedHttpErrors: RegExp[];
};

type Fixtures = {
  /** Auto fixture: fails the test on any unexpected browser problem. */
  browserHealth: void;
};

export const test = base.extend<Options & Fixtures>({
  allowedConsoleMessages: [[], { option: true }],
  allowedHttpErrors: [[], { option: true }],

  browserHealth: [
    async ({ page, allowedConsoleMessages, allowedHttpErrors }, run) => {
      const problems: string[] = [];

      page.on("console", (msg) => {
        const type = msg.type();
        if (type !== "error" && type !== "warning") return;
        const text = msg.text();
        if (allowedConsoleMessages.some((re) => re.test(text))) return;
        problems.push(`console.${type}: ${text}`);
      });
      page.on("pageerror", (error) => problems.push(`uncaught: ${error.message}`));
      page.on("response", (response) => {
        const status = response.status();
        if (status < 400) return;
        const url = response.url();
        if (allowedHttpErrors.some((re) => re.test(url))) return;
        problems.push(`HTTP ${status}: ${url}`);
      });

      await run();

      expect(problems, "browser console and network should be clean").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Marks the current document so a later check can prove a navigation was
 * client-side (no full page reload).
 */
export async function markDocument(page: Page) {
  await page.evaluate(() => {
    (window as Window & { __e2eMarker?: boolean }).__e2eMarker = true;
  });
}

export async function isSameDocument(page: Page) {
  return page.evaluate(
    () => (window as Window & { __e2eMarker?: boolean }).__e2eMarker === true,
  );
}
