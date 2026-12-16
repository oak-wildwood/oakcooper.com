# Writing

Each article is one MDX file in this folder. The file name is the URL:
`resume-pdfs-vs-the-parsers.mdx` is served at `/writing/resume-pdfs-vs-the-parsers`.

## Frontmatter

Every file starts with a block like this:

```yaml
---
title: Resume PDFs vs. the parsers
summary: What five PDF text extractors did to one resume.
date: 2026-12-16
tags: [Resumes, PDF]
draft: true
---
```

| Field     | Required | Notes                                                       |
| --------- | -------- | ----------------------------------------------------------- |
| `title`   | yes      | The page title and the heading.                             |
| `summary` | yes      | One or two sentences, shown on the index and link previews. |
| `date`    | yes      | `YYYY-MM-DD`. Set it to the day the article goes live.      |
| `tags`    | no       | A short list.                                               |
| `draft`   | no       | `true` keeps it off the live site. Defaults to `false`.     |

A missing or malformed field fails the build with a message naming the file,
so a typo can't publish a broken page. Reading time is counted from the text.

## Drafts

`draft: true` articles show up:

- locally, under `npm run dev`
- on Vercel preview deployments (any branch other than `main`)
- in a local production build run with `SHOW_DRAFTS=1`

They never show on the production site, and the WRITING menu link and the home
page's Writing section only appear once at least one article is published.
A draft page carries a "Draft" banner so a preview is never mistaken for live.

## Publishing

1. Write on a branch. Push it to get a preview deployment and read the draft
   exactly as it will look.
2. When it's ready, set `date` to today and `draft: false`.
3. Merge. The production build picks it up.

## Body

Body text is Markdown (GitHub-flavored: tables, task lists, strikethrough)
plus anything MDX allows. Comments look like `{/* this */}`; HTML comments
aren't valid MDX.
