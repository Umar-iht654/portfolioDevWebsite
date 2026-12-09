import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Open Graph fields shared by every page.
 *
 * Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's `openGraph` object entirely. Every segment that sets `openGraph`
 * must therefore spread these in, or link previews lose the site name, type
 * and locale.
 */
export const sharedOpenGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  locale: "en_GB",
  siteName: site.name,
};
