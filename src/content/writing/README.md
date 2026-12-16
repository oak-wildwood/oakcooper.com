# Writing

Each article is one MDX file in this folder. The file name is the URL:
`resume-pdfs-vs-the-parsers.mdx` is served at `/writing/resume-pdfs-vs-the-parsers`.

`formatting-sample.mdx` is a permanent draft that exercises every element. It
never publishes; it keeps the build working when no article exists and gives
preview deployments a page for checking styles. Keep it.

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

## Asides

Write them as Obsidian callouts, so a note pasted from the vault works as is:

```md
> [!aside] Why I send PDFs
> A PDF looks exactly the same on a recruiter's laptop as it does on mine…
```

Put each one after the paragraph it belongs to. From 1440px wide they sit in
the right margin beside that paragraph; narrower, they appear inline. The main
text should read straight through without them.

## Images

Put the file in `public/writing/` and reference it on a line of its own:

```md
![resume-lint report](/writing/resume-lint-report.png)
```

It shows as a cropped thumbnail with the alt text as its caption; clicking it
opens the full image in a lightbox. Write the alt text as the caption you want.
