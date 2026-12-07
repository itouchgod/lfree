import type { Locale } from "@/i18n/routing";
import { getAllContent, getContentBySlug, getChangelogByApp, type ContentFrontmatter } from "@/lib/content";
import { getPublishedAppBySlug, getPublishedApps } from "@/lib/data/apps";

function isPublishedRelease(entry: { frontmatter: ContentFrontmatter }) {
  const { appSlug, published } = entry.frontmatter;
  return published !== false && (!appSlug || Boolean(getPublishedAppBySlug(appSlug)));
}

export function getChangelogTitle({ appSlug, title }: ContentFrontmatter) {
  const app = appSlug ? getPublishedAppBySlug(appSlug) : undefined;
  return app && /^v?\d/.test(title) ? `${app.name} ${title.replace(/^v/, "")}` : title;
}

export function getChangelogEntries(locale: Locale = "en") {
  return getAllContent("changelog", locale).filter(isPublishedRelease);
}

export function getChangelogEntry(slug: string, locale: Locale = "en") {
  const entry = getContentBySlug("changelog", slug, locale);
  return entry && isPublishedRelease(entry) ? entry : null;
}

export function getLatestChangelogEntries(limit = 5, locale: Locale = "en") {
  return getChangelogEntries(locale).slice(0, limit);
}

export function getAppsWithChangelog(locale: Locale = "en") {
  const appSlugs = new Set(
    getChangelogEntries(locale).map((e) => e.frontmatter.appSlug).filter(Boolean)
  );
  return getPublishedApps().filter((app) => appSlugs.has(app.slug));
}

export { getChangelogByApp };
