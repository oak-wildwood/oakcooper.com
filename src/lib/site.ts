/**
 * The canonical origin. Canonical URLs, share-image URLs and the RSS feed are
 * built from it, so links shared from a preview deployment still point at the
 * live site.
 */
export const SITE_URL = "https://oakcooper.com";

/** True for a link that leaves this site, so it can open in a new tab. */
export const isExternalLink = (href: string | undefined): boolean =>
  !!href &&
  /^https?:\/\//i.test(href) &&
  !href.startsWith(SITE_URL) &&
  !href.startsWith(SITE_URL.replace("://", "://www."));
