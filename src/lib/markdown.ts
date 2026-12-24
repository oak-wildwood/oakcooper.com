import type { ArticleMeta } from "@/lib/article-meta";
import { TIERS, VISIBLE_PROJECTS } from "@/lib/projects";
import {
  AVAILABILITY,
  EARLIER,
  PROFILE,
  RESUMES,
  ROLES,
  SKILLS,
} from "@/lib/resume";
import { SITE_URL } from "@/lib/site";
import { TESTIMONIALS } from "@/lib/testimonials";

/**
 * The site as Markdown, for agents: llms.txt, and a .md twin of each page.
 * Built from the same data the pages render, so there is no second copy of
 * the content to keep current.
 */

const lines = (items: (string | false | undefined)[]) =>
  items.filter(Boolean).join("\n");

const availability = () =>
  AVAILABILITY.open
    ? `${AVAILABILITY.statement} Get in touch through the contact form at ${SITE_URL}/#contact or on LinkedIn: ${PROFILE.linkedin}`
    : `${PROFILE.name} is not looking for work at the moment.`;

const resumeLinks = () =>
  RESUMES.map(
    ({ label, href }) =>
      `- [${label.charAt(0)}${label.slice(1).toLowerCase()} (PDF)](${SITE_URL}${href})`,
  ).join("\n");

const articleLinks = (articles: ArticleMeta[]) =>
  articles
    .map(
      (a) =>
        `- [${a.title}](${SITE_URL}/writing/${a.slug}.md): ${a.summary} (${a.date})`,
    )
    .join("\n");

const join = (sections: (string | false)[]) =>
  sections.filter(Boolean).join("\n\n") + "\n";

/** /llms.txt, in the format from llmstxt.org: title, summary, link lists. */
export function buildLlmsTxt(articles: ArticleMeta[]): string {
  return join([
    `# ${PROFILE.name}`,
    `> ${PROFILE.title}. ${AVAILABILITY.open ? AVAILABILITY.statement : ""}`.trimEnd(),
    PROFILE.claim,
    `## Availability\n\n${availability()}`,
    `## Profile\n\n- [Full profile](${SITE_URL}/index.md): experience, skills, projects and recommendations in one Markdown file\n${resumeLinks()}`,
    articles.length > 0 && `## Writing\n\n${articleLinks(articles)}`,
    `## Elsewhere\n\n- [LinkedIn](${PROFILE.linkedin})\n- [GitHub](${PROFILE.github})`,
  ]);
}

/** /index.md, the home page. */
export function buildProfileMarkdown(articles: ArticleMeta[]): string {
  const roles = ROLES.map((role) => {
    const bullets = role.bullets
      .map((b) =>
        typeof b === "string" ? `- ${b}` : `- **${b.lead}**${b.text}`,
      )
      .join("\n");
    return `### ${role.title}, ${role.company}\n\n${role.start}–${role.end} · ${role.place}\n\n${bullets}`;
  });

  const skills = SKILLS.map(
    ({ label, note, items }) =>
      `- **${label}**${note ? ` (${note.toLowerCase()})` : ""}: ${items.join(", ")}`,
  );

  const projects = VISIBLE_PROJECTS.map((p) =>
    join([
      `### ${p.name}${p.tagline ? `: ${p.tagline}` : ""}`,
      p.blurb,
      lines([
        `- Status: ${TIERS[p.tier].label}. ${TIERS[p.tier].note}`,
        `- Year: ${p.year}`,
        `- Built with: ${p.stack.join(", ")}`,
        p.repo && `- Source: ${p.repo}`,
        p.live && `- Live: ${p.live}`,
      ]),
    ]).trimEnd(),
  );

  const recommendations = TESTIMONIALS.map((t) => {
    const who = [t.name, t.title, t.company, t.relationship]
      .filter(Boolean)
      .join(", ");
    return `> ${t.quote}\n>\n> — ${who}`;
  });

  return join([
    `# ${PROFILE.name}`,
    PROFILE.title,
    `## Availability\n\n${availability()}`,
    `## Summary\n\n${PROFILE.claim}`,
    `## Resumes and links\n\n${resumeLinks()}\n- [LinkedIn](${PROFILE.linkedin})\n- [GitHub](${PROFILE.github})`,
    `## Experience`,
    ...roles,
    EARLIER,
    `## Skills\n\n${skills.join("\n")}`,
    `## Projects`,
    ...projects,
    articles.length > 0 && `## Writing\n\n${articleLinks(articles)}`,
    `## Recommendations`,
    ...recommendations,
  ]);
}

/** /writing.md, the article index. */
export function buildWritingMarkdown(articles: ArticleMeta[]): string {
  return join([
    `# Writing by ${PROFILE.name}`,
    articleLinks(articles),
    `About the author: ${SITE_URL}/index.md`,
  ]);
}

/** /writing/<slug>.md: the article as written, with its links made absolute. */
export function buildArticleMarkdown(
  meta: ArticleMeta,
  source: string,
): string {
  const body = source
    .replace(/^---[\s\S]*?\n---\n/, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\]\(\/(?!\/)/g, `](${SITE_URL}/`)
    .trim();
  return join([
    `# ${meta.title}`,
    `By ${PROFILE.name} · ${meta.date} · ${SITE_URL}/writing/${meta.slug}`,
    `_${meta.summary}_`,
    body,
    `---`,
    `About the author: ${PROFILE.bio} ${availability()}`,
  ]);
}

/** A Markdown response that names the HTML page as the original, so search
 *  engines don't index the two as duplicates. */
export function markdownResponse(body: string, canonicalPath: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${SITE_URL}${canonicalPath}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
