# Share-image fonts

TTF copies of the site's three typefaces, read by `next/og` when it renders the
article share images (`src/app/writing/[slug]/opengraph-image.tsx`). Satori,
the renderer behind `next/og`, can't use the WOFF2 files that `next/font`
serves, so these are committed separately.

All three are from Google Fonts under the SIL Open Font License 1.1:
Space Grotesk (SemiBold), JetBrains Mono (Medium), Newsreader (Regular).
