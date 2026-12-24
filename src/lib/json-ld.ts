import type { ArticleMeta } from "@/lib/article-meta";
import { AVAILABILITY, PROFILE, SKILLS } from "@/lib/resume";
import { SITE_URL } from "@/lib/site";

/** Shared by every page's data, so they all describe the same person. */
const PERSON_ID = `${SITE_URL}/#oak`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PROFILE.name,
  url: SITE_URL,
  jobTitle: PROFILE.title,
  sameAs: [PROFILE.linkedin, PROFILE.github],
};

/** The home page: who Oak is, and the work Oak is looking for. */
export function profileJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    name: `${PROFILE.name} — ${PROFILE.title}`,
    mainEntity: {
      ...person,
      description: AVAILABILITY.open
        ? `${PROFILE.bio} ${AVAILABILITY.statement}`
        : PROFILE.bio,
      knowsAbout: SKILLS.flatMap((band) => band.items),
      // schema.org has no "open to work" property; `seeks` is the closest.
      ...(AVAILABILITY.open && {
        seeks: {
          "@type": "Demand",
          name: `${AVAILABILITY.roles} engineering roles`,
          description: AVAILABILITY.statement,
        },
      }),
    },
  };
}

export function articleJsonLd(article: ArticleMeta) {
  const url = `${SITE_URL}/writing/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    keywords: article.tags,
    image: `${url}/opengraph-image`,
    url,
    mainEntityOfPage: url,
    author: person,
  };
}
