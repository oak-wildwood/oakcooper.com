/**
 * The canonical origin. Canonical URLs, share-image URLs and the RSS feed are
 * built from it, so links shared from a preview deployment still point at the
 * live site.
 */
export const SITE_URL = "https://oakcooper.com";

/** True for a link that leaves this site, so it can open in a new tab. */
export function isExternalLink(href: string | undefined): boolean {
  if (!href || !/^https?:\/\//i.test(href)) return false;
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    return host !== new URL(SITE_URL).hostname;
  } catch {
    return false;
  }
}
