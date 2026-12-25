import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Menu } from "@/components/Menu";
import { getArticles } from "@/lib/articles";
import { AVAILABILITY } from "@/lib/resume";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Self-hosted variable fonts (latin subset, from Google Fonts, SIL OFL 1.1).
// Committed rather than fetched by next/font/google, so a build never depends
// on reaching Google. Visitors get the same files either way: next/font
// serves them from this site.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const newsreader = localFont({
  src: "./fonts/Newsreader-Variable.woff2",
  variable: "--font-newsreader",
  weight: "300 400",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains-mono",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Oak Cooper — Senior Frontend / Fullstack Engineer",
  description: [
    "Product engineer who builds the UI and owns the outcome for the user. Twenty-five years in software: .NET, Angular, Vue, NestJS, TypeScript.",
    AVAILABILITY.open &&
      `Open to work: ${AVAILABILITY.location.toLowerCase()}, ${AVAILABILITY.terms.toLowerCase()}.`,
  ]
    .filter(Boolean)
    .join(" "),
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The WRITING link appears once there is something published to read.
  const hasWriting = (await getArticles()).length > 0;
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full">
        <Menu showWriting={hasWriting} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
