import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { formatDate, getArticles } from "@/lib/articles";

// The link-preview card for an article: LinkedIn, Slack and the rest show it.
export const alt = "Article from oakcooper.com";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

const font = (file: string) =>
  readFile(path.join(process.cwd(), "src/assets/fonts", file));

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Metadata only: no need to import the compiled MDX body.
  const { slug } = await params;
  const article = (await getArticles()).find((a) => a.slug === slug);
  if (!article) throw new Error("No article for this share image");

  const [grotesk, mono, serif] = await Promise.all([
    font("SpaceGrotesk-SemiBold.ttf"),
    font("JetBrainsMono-Medium.ttf"),
    font("Newsreader-Regular.ttf"),
  ]);

  const titleSize = article.title.length > 48 ? 64 : 80;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#0e1018",
        color: "#f1eee7",
      }}
    >
      <div
        style={{
          display: "flex",
          fontFamily: "JetBrains Mono",
          fontSize: 22,
          letterSpacing: 3,
          color: "#9297ad",
        }}
      >
        OAKCOOPER.COM / WRITING
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            width: 72,
            height: 3,
            background: "#e8c98c",
            marginBottom: 36,
          }}
        />
        <div
          style={{
            fontFamily: "Space Grotesk",
            fontSize: titleSize,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 1000,
          }}
        >
          {article.title}
        </div>
        <div
          style={{
            // Two lines at most, so a long summary can't crowd the footer.
            display: "block",
            lineClamp: 2,
            fontFamily: "Newsreader",
            fontSize: 34,
            lineHeight: 1.35,
            color: "#a3a9bb",
            marginTop: 28,
            maxWidth: 960,
          }}
        >
          {article.summary}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "JetBrains Mono",
          fontSize: 22,
          letterSpacing: 3,
          color: "#9297ad",
        }}
      >
        <span>OAK COOPER</span>
        <span>
          {formatDate(article.date).toUpperCase()} · {article.readingMinutes}{" "}
          MIN READ
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: grotesk, weight: 600 },
        { name: "JetBrains Mono", data: mono, weight: 500 },
        { name: "Newsreader", data: serif, weight: 400 },
      ],
    },
  );
}
