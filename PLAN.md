# oakcooper.com — build plan

Working plan for the portfolio rebuild. Written to be picked up cold in a new session:
everything decided so far, why, and what is left. Update it as things land.

**Last updated:** 2026-09-06

---

## Today's session queue

Ordered, so a cold session (or a context clear mid-session) knows what's next:

1. ✅ **Collapsing menu** — fixed and verified live (collapse + active-section
   highlight, including the page-bottom edge case). See "Code, as built."
2. **Workshop the About copy** — Claude's draft exists; refine it toward Oak's voice.
3. **Screenshots + roster lock** — Oak shoots the screens, then decide together which
   projects actually ship in v1 (roster in `CLAUDE.md` may shrink for launch).
4. **Publish** — Vercel import, point oakcooper.com at it.
5. **Retire the Gatsby repo** — archive `oak-wildwood/dev-portfolio` once cutover holds.

The goal is shipping today, not sequencing every phase below in order — Phase 4
(Server Action, OG images) is not in today's queue and can wait past launch.

## Where this stands

Phase 0 (design brief) is **done**. Phase 3 (design build) is **in progress** —
tokens, page shell, sticky stack, and the collapsing menu are built and green. The
screenshot viewer is the one outstanding interactive piece.

```
✅ Phase 1  Scaffold
✅ Phase 0  Design brief — direction settled, mockups approved
🔨 Phase 3  Design build — shell + stack + menu done; viewer outstanding
⬜ Phase 2  React fundamentals — folded into Phase 3's Client Components
⬜ Phase 4  Server features — contact form as Server Action, next/og images
⬜ Phase 5  Cutover — oakcooper.com → Vercel, archive the Gatsby repo
```

Phase 2 and 3 swapped order in practice: the React learning now happens inside the
real design rather than before it, because the Client Components are genuinely the
clearest illustration of the server/client boundary.

---

## The design, settled

### Positioning

Audience is **recruiters and hiring managers**, not designers.

The argument is Oak's **professional record** — the NestJS/GraphQL services and the
Vue app in front of them, the Vue 3 migration, the ~$80K/yr pipeline saving,
observability built twice, AI guardrails, team leadership. The side
projects are **evidence for that claim, not the claim itself**. Hence: claim first,
evidence after.

An earlier version of `CLAUDE.md` said "let the work lead from the first viewport."
That advice comes from *designer* portfolios, where the work is the product, and it
is wrong here — leading with small personal apps reads as a ceiling rather than a
footnote. Corrected.

Positioning is **fullstack** — Node/NestJS and Vue, backed by a decade-plus of .NET.
Changed 2026-11-05 from the original *design-centric frontend* call. The frontend-only
search drew few responses, and the record already held the backend evidence (NestJS
microservices at ACV, ASP.NET at Dick's and Morneau Shepell) without the headline
using it. The one-claim rule still holds: the claim is *fullstack*, and design systems
dropped out of it rather than becoming a third co-headline. Backend wording stays
within what Oak actually did — he *contributed to* the NestJS services and *helped*
split data access into domain microservices; he did not own them. Kubernetes is
working knowledge, not expertise. Source of truth for these limits:
`~/Vault/Job Search 2026/Fullstack Resume Update 2026-10-30.md`.

### Three-second claim

**"Meticulous."** Minimalist but not empty. Restraint reads as confidence.

### Surface — "Editorial"

Chosen over a warmer "Nocturnal" direction. Both were mocked; Oak picked Editorial
and asked for more color, so the Cairn gold came across.

| | |
|---|---|
| Ground | `#0E1018` — cool off-black, never pure black |
| Accent | `#E8C98C` — **lifted from `cairn/src/lib/theme.ts`**, which calls itself the design spec |
| Display | Space Grotesk |
| Reading copy | Newsreader (light) |
| Labels | JetBrains Mono, letterspaced small caps |

**The gold is rationed.** It is allowed on: the tier meter, one rule under the name,
the availability dot, links, and — added 2026-09-06 — the Skills section's
AI-assisted-engineering band, the one skill category worth calling out as a real
differentiator rather than raw years-of-depth. `Skills.tsx`'s "Deep" band had drifted
into a sixth, unintentional gold spot (gold label text on plain chips, next to the
AI band's dim-gold label on gold chips) with no clear reason — corrected to plain so
the AI band is the section's sole accent. If a further thing wants gold, something
else gives it up. This constraint is doing real work — it is why the page reads as
restrained.

### The signature move — the maturity axis

Every project shows how finished it actually is: **Polished · In progress ·
Prototype · Planned**, carried by a four-step meter (lit rules for completed steps,
dashed for the rest).

Why it earns its place:

- Most dev portfolios hide unfinished work, which costs them their most interesting
  projects.
- Honesty legible at a glance **is** meticulousness — it demonstrates the trait
  instead of asserting it.
- It is structural, so it survives content churn. Design the tiers, not the projects.
- One sentence to describe to someone else. That is the test.

**Typography stays uniform across every project.** Oak explicitly rejected varying
font sizes per tier — the widget carries the tier, the type does not. An early spike
encoded tier in type size; that was removed.

The idiom is borrowed from Cairn, which already encodes state this way: solid stroke
plus glow for witnessed parts, dashed and unglowing for emerging ones.

### Page order

```
01 Hero            name, title, claim, and every external link (GitHub, LinkedIn, resume)
02 About           bio; both sides of the API; the .NET decade as the backstory
03 Experience      the record and the numbers
04 Skills          banded by depth, honestly
05 Work            the sticky panel stack — evidence
06 Recommendations manual-cycle carousel of LinkedIn recommendations — third-party
                   validation of the evidence above, right before the CTA
07 Contact
```

Links live in the hero so a recruiter with thirty seconds needs no scrolling.

Work sits at the end on purpose. It also solves a scroll-budget problem: the stack
costs ~1 viewport per panel, so five projects is ~5 viewports. At the end, someone
who has seen enough simply stops instead of scrolling past all of it to reach the bio.

**Known trade-off:** a visitor who bounces after two screens never sees the stack,
which is the distinctive move. Hedges in place: the hero facts row says "5, tiered
honestly", and the menu will read "Work — 5 projects". If that proves insufficient,
the fallback is one teaser panel high on the page with the full stack at the end.
Do not build that until it is a demonstrated problem.

### The sticky panel stack

Full-viewport panels, `position: sticky; top: 0`, each scrolling up over the last
like dealing cards onto a deck.

**It is pure CSS.** No GSAP, no ScrollTrigger, no scroll listener, no animation
library. This was verified by reading the DOM of two reference sites
(centrephotogeneve.ch and michaelpumo.com) — both do exactly this, in Tailwind
arbitrary values. The entire effect is one class string.

Panels are `92dvh`, not `100dvh`, so a sliver of the next panel always shows — the
cue that the stack continues.

The stack **must stay inside its own wrapper** (`Work.tsx`). A sticky element only
sticks while its containing block is in view; scoping it is what lets the last panel
release so About and Contact scroll normally instead of being covered.

---

## Code, as built

```
src/
  app/
    globals.css        design tokens in Tailwind v4 @theme; the `label` utility
    layout.tsx         three Google fonts via next/font, metadata
    page.tsx           section order; all Server Components
  lib/
    projects.ts        Tier type, TIERS table, PROJECTS array
    resume.ts          PROFILE, ROLES, EARLIER, SKILLS — from the 2026 resume
    testimonials.ts    Testimonial type, TESTIMONIALS array — LinkedIn recs,
                        trimmed the same way resume.ts trims for on-screen reading
  components/
    Hero.tsx  About.tsx  Experience.tsx  Skills.tsx  Contact.tsx
    Work.tsx           stack wrapper — scopes sticky
    ProjectPanel.tsx   one panel; `sticky top-0 h-panel` is the effect
    TierMeter.tsx      the four-rule meter
    Testimonials.tsx   Recommendations section wrapper (Server Component)
    TestimonialCarousel.tsx  "use client" island — manual prev/next + dots
    Menu.tsx           a "use client" island — collapsing top bar
  hooks/
    useCollapsedPastHero.ts   hero-visibility → collapsed boolean
    useActiveSection.ts       scroll-driven active section id, plus the
                              exported pure `computeActiveSection` — unit
                              tested in useActiveSection.test.ts
public/screens/        screenshots go here; see its README
```

State: `next build` green, `tsc --noEmit` clean, `eslint` clean, `/` still
prerenders as `○ (Static)` even with `Menu.tsx` mounted — the Client Component
boundary is small enough that it doesn't change the page's rendering strategy.

Testing: Vitest + React Testing Library, per Next's own guide
(`node_modules/next/dist/docs/01-app/02-guides/testing/vitest.md`). Config in
`vitest.config.mts` (jsdom environment, native `resolve.tsconfigPaths` for the
`@/*` alias — no separate plugin needed). `npm test` runs once, `npm run
test:watch` for dev. `@types/node` bumped `^20` → `^24` to match the actual
Node runtime and satisfy Vitest 5's peer requirement — a pre-existing
staleness from scaffold time, not caused by adding tests.

The throwaway `/spike/stack` route has been deleted; the real stack supersedes it.

---

## What is left

### 1. Screenshots — Oak

Nothing is wired up yet; every project's `screens` array is empty and panels render
an "AWAITING SCREENS" placeholder, which is honest but not the goal.

Drop files in `public/screens/` as `<slug>-<n>.png`, then fill each project's
`screens` array in `src/lib/projects.ts` with `src`, `alt`, `caption`, and the real
pixel `width`/`height` (next/image needs the dimensions to avoid layout shift).

Two or three per project. The first is the panel cover; the rest appear in the viewer.

> **Do not use Claude in Chrome to capture these.** Oak takes screenshots himself —
> browser tooling is slow and token-heavy. Ask before using it for anything.

### 2. The collapsing menu — done

`Menu.tsx` is a **Client Component** (`"use client"`): a sticky top bar that
collapses past the hero and highlights the active section while scrolling. Both
behaviors are scroll-driven state, resolved via a `scroll` listener rather than
`IntersectionObserver` for the active-section case — the `work` section wraps the
whole sticky panel stack, so its bounding box is many viewports tall, and a
short final section (`contact`) immediately after it can leave the page with no
scroll distance left for a threshold-line approach to ever reach it. Verified live
against the running dev server, including the page-bottom edge case.

### 3. The screenshot viewer

Opens from "VIEW SCREENS" on a panel and cycles through that project's screens.
Needs index state, keyboard navigation (arrows, Escape), and focus management.
`ProjectPanel.tsx` has a `TODO(oak)` marking the seam.

### 4. Remaining content passes

- ✅ **About/Hero copy voice pass — done 2026-09-06.** Read aloud line by line;
  reworked the Hero claim to drop the "twenty-five years" framing (softened to
  the AI-guardrails/friction angle instead — resolves the open question below)
  and fixed the About "sixteen years, full-stack .NET" line against the actual
  resume (closer to a decade-plus, not exclusively .NET). Cross-checked against
  `~/Documents/2026 Job Search/Oak Cooper Resume 2026.pdf` and the Vault's
  `Job Search - LinkedIn and Strategy 2026-07-15.md`. UX/accessibility was
  considered as a positioning angle and dropped — not backed by much tangible
  resume evidence, so don't lean on it here.
- Postmarked has no screenshots because it is mid-redesign. It slots into the
  **In progress** tier when ready.
- Family Meal (the recipe site) is **Angular on purpose** — eight years of production Angular (2014–2022, AngularJS through Angular 8+) and
  nothing public to point at. Filling the Prototype tier needs a night of design work.
- ✅ `public/oak-cooper-resume-2026.pdf` added; the Hero's resume link now has a
  `download` attribute so it saves instead of opening inline in the browser.
- ✅ **Resume refresh — done 2026-09-15.** New PDF from
  `~/Documents/2026 Job Search/Oak Cooper Resume 2026.pdf` replaced the old one.
  `resume.ts` ROLES/EARLIER synced against the new facts (Pinia migration and the
  reconditioning-workflow bullet added to ACV; Centrafuse added to EARLIER).
  Left `PROFILE.claim` and `SKILLS` untouched — both are deliberate site-voice
  edits (see the voice pass above and the frontend-only positioning call), not a
  transcription of the resume, so they don't move just because the PDF did.
- ✅ **Resume refresh — done 2026-09-23.** New PDF from
  `~/Documents/2026 Job Search/Oak Cooper Resume 2026.pdf` replaced the old one.
  Added one new ACV bullet to `resume.ts` — the error-handling/logging standard
  adopted across services in multiple languages and teams — as the standout new
  fact. Left out the PDF's other new bullet (role-based navigation for the
  multi-dealer product): it's feature work similar in kind to the reconditioning
  bullet already on the site, and adding both would've pushed the role past the
  5-7 bullet ceiling for no real gain in distinctiveness. `PROFILE.claim`,
  `SKILLS` (backend/NestJS still deliberately excluded), and all other roles
  unchanged — no new facts there this round.

- ✅ **Fullstack repositioning — done 2026-11-05.** Site now serves the Fullstack
  resume (`~/Documents/2026 Job Search/Oak Cooper Resume 2026 (Fullstack).pdf`)
  and claims fullstack throughout: metadata, Hero title/claim/facts, About,
  Contact status line. ACV bullets reordered backend-first (NestJS layer, domain
  microservice split, ADR); Pinia folded into the Vue 3 bullet; the
  reconditioning-workflow bullet dropped (not on the fullstack resume). Dick's
  gained the ASP.NET MVC bullet in place of the Angular 4→8 upgrade. Rockwater
  left `EARLIER`, as on the resume. Skills: the Deep band split into Frontend and
  Backend, both "years of production work"; CSS architecture and Accessibility
  dropped (accessibility was already ruled out as an angle — see the voice pass);
  Kubernetes and GitHub Actions added to Platform. React/Next.js stay in the
  dashed band even though the resume lists them under Frontend — the site's
  banding is by depth, and they're recent. Postmarked's blurb and stack now show
  its Firebase backend. Hero facts: the stack split into Frontend and Backend
  rows; "Based: Remote" dropped (Contact already says remote); "Also known for"
  now reads "AI guardrails · an eye for UX". That's a deliberate exception to the
  voice pass's "don't lean on UX": it's one short phrase, not a positioning angle,
  and a product designer's recommendation in Testimonials backs it ("exceptional
  user experience insight to design reviews"). About's lead line opens with
  "Product-minded" — the one place that word lives, so it isn't repeated
  across sections. The design itself is unchanged: "meticulous", Editorial,
  and the maturity axis all carry over. Gap: the Work section is still mostly
  frontend; Job Funnel is the strongest backend side project but its repo can't
  go public as-is (see the Vault note). A trimmed public repo is the next step.

- ✅ **Resume refresh — done 2026-11-18.** New PDF from
  `~/Documents/2026 Job Search/Oak Cooper Resume 2026 (Fullstack).pdf` (product-engineer
  framing, Oak's fact corrections). ACV bullets synced: added the embed auth fix, the
  outage-alert story, and Claude Code adoption with the team's use of the PR-description
  skill; previews now say other teams adopted them; monitoring now says "linked browser
  sessions to backend traces". Dropped the data-access bullet (cut from the resume as weaker
  evidence), the "guardrails / ran interviews" bullet (replaced on the resume), and the
  test-suite bullet (still on the PDF; left off to keep the role at 8 bullets). Facts to
  keep straight: the PR skill was adopted by **the team**, not the org; Oak used feature
  flags but didn't implement them; say "linked to backend traces", not OTel.
  `PROFILE.claim`, `SKILLS`, other roles and `EARLIER` unchanged (site voice; no new facts).
- ✅ **Both resumes on the site — done 2026-11-18.** Decision: the site stays positioned
  fullstack with the product-engineer framing on top (the claim is UI-first, so it reads
  right for frontend roles too), and it now offers both PDFs. `RESUMES` in `resume.ts`
  feeds the Hero (resume buttons on their own row, so they read as a pair), Experience,
  and Contact; every resume link now has `download`. Fullstack keeps its old URL so
  existing links still work; Frontend is `public/oak-cooper-resume-2026-frontend.pdf`.
  No `/frontend` landing page: one page is enough unless frontend recruiters balk at
  the Fullstack title.
- ✅ **Designed resumes — done 2026-11-18.** Both site PDFs swapped for the designed
  versions (`… - Designed.pdf`, generated from the Docs by `~/Code/resume-design` and
  checked against five text extractors). Same wording as the plain PDFs; the plain ones
  stay for ATS upload forms. URLs unchanged.
- ✅ **Experience bullet lead-ins — done 2026-11-18.** Every role's bullets are now
  `{ lead, text }` in `resume.ts`; `Experience.tsx` renders the lead in `font-medium
  text-paper` (brighter, not heavier) so each role scans quickly. ACV leads match the
  resume's bold leads; Hudson and Dick's leads are the opening clause of each bullet (the
  resume has no leads for those roles). The rest keeps the site's fuller wording. Plain
  strings are still accepted and render without a lead.
- ✅ **Job Funnel resume entry — done 2026-12-06.** The Fullstack resume's Job Funnel
  project now says Jev, a purpose-built classifier, sorts incoming email (it had said a
  Claude Haiku model). Both site PDFs re-copied from the canonical builds; `resume.ts`
  unchanged, since it doesn't carry personal projects.
  The Frontend resume gained a Family Meal project entry (Angular 21 SSR, Supabase, public
  repo) after Postmarked; it stays at 2 pages.
- ✅ **Core Web Vitals on the monitoring bullet — done 2026-12-15.** Both resumes' ACV
  browser-monitoring bullet now says it tracked Core Web Vitals, and the Skills line reads
  "New Relic (Browser, Core Web Vitals)". The site bullet got the same phrase. It's monitoring
  only, not a claim of improving the metrics. `SKILLS` left alone: it's banded by depth and
  doesn't list vendor features. Both site PDFs re-copied from the canonical builds.

### Writing section (/writing) — built on a branch, 2026-12-16

Short think pieces (600–1,200 words) live on the site first; LinkedIn gets a
shorter post that links back. Decided in a design session:

- **Where:** `/writing` and `/writing/<slug>`. WRITING sits last in the menu,
  after a divider, because it's a separate page rather than a home section. The
  home page's "06 / Writing" section (latest three) sits between Work and
  Recommendations so the claim and record still come first.
- **Authoring:** one MDX file per article in `src/content/writing/`, YAML
  frontmatter (title, summary, date, tags, draft). No admin or CMS: drafts are
  private by build rules, not by sign-in. `src/content/writing/README.md` is
  the workflow.
- **Drafts:** visible in `next dev`, on Vercel previews and with
  `SHOW_DRAFTS=1`; never in production. The menu link, home section and
  `/writing` index only exist once something is published.
- **Every article ends with an author block** (role, claim, open-to-work,
  work/resume/LinkedIn links), since most readers arrive from LinkedIn.
- Still open: article page details (code highlighting, figures, a carousel for
  extractor output), the index layout, OG images, canonical URLs, RSS.

### Search engines and agents — built 2026-12-24

- **Open to work** is one object, `AVAILABILITY` in `resume.ts`. The hero, contact
  section, article author block, structured data and every Markdown file read it.
  Set `open: false` there to turn it off everywhere (then trim the last sentence
  of the description in `layout.tsx`).
- **Markdown twins.** `/llms.txt`, `/index.md`, `/writing.md` and
  `/writing/<slug>.md` are generated from the page data (`src/lib/markdown.ts`), so
  there is no second copy to maintain. A page's own URL also returns Markdown when
  the request's `Accept` header asks for it (rewrites in `next.config.ts`).
- **AI training: not on the articles** (Oak, 2026-12-25). `robots.ts` keeps training
  crawlers out of `/writing` and sets `ai-train=no` for the rest. AI search and live
  lookups stay allowed. Named crawlers change, so recheck the list now and then.
- **Crawling.** Otherwise `robots.ts` allows everyone; `sitemap.ts` lists
  the pages, articles and both resumes. JSON-LD: `ProfilePage` at home, `BlogPosting`
  on articles.
- The email address stays out of all of it, for the same reason the Hero has no
  mailto. A test enforces this.
- Google ignores llms.txt; crawlable HTML, the sitemap and the structured data are
  what search uses. The Markdown is for agents reading the site for someone.

### 5. Phase 4 — Server features

Contact form as a **Server Action** (Oak writes this — highest-value learning in the
project), and dynamic OG images via `next/og`.

### 6. Phase 5 — Cutover

Import to Vercel, point oakcooper.com at it, archive the Gatsby repo. Domain and DNS
moved over 2026-09-07. Remaining: archive `oak-wildwood/dev-portfolio` once this
build is content-complete.

---

## PR previews

Connect this repo's Vercel project via Vercel's GitHub integration — separate from
the Phase 5 domain cutover, and needs no workflow YAML. Every push registers a real
GitHub Deployment (Environments tab on the PR, not a bot comment), and every branch
gets a stable alias URL (`oakcooper-com-git-<branch-slug>-<vercel-scope>.vercel.app`)
that doesn't change across commits, unlike Vercel's default per-deployment URL. Repo
is public now (moved up from the Phase 5 schedule) — nothing in it was private-only.

**Manual step (needs Oak's own Vercel login):** import `oak-wildwood/oakcooper.com` at
vercel.com/new, accept zero-config detection, deploy.

---

## Coach mode — how to work on this

Superseded 2026-09-06: Claude now implements Client Components and the Phase 4
Server Action directly rather than scaffolding them for Oak to write. CSS, layout,
tooling, and config were always fair game to just do.

---

## Reference

- Design sourcing, references, and the reasoning behind the direction:
  `~/Vault/Projects/Portfolio Design Inspiration Sourcing 2026-08-23.md`
- Approved mockups (7 artboards, Editorial direction):
  https://claude.ai/code/artifact/143aa9e0-35cd-423d-adbb-c8523ab43268
- Resume: `~/Documents/2026 Job Search/Oak Cooper Resume 2026 (Fullstack).pdf` (the
  site serves this one; `(Frontend).pdf` beside it is for frontend-only applications)
- Cairn's palette, which is the source of this site's accent:
  `~/Code/cairn/src/lib/theme.ts`
