import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Writing } from "@/components/Writing";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { getArticles } from "@/lib/articles";
import { profileJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
  openGraph: { type: "profile", url: "/", siteName: "Oak Cooper" },
};

/**
 * One long scroll. Claim first, evidence after: who I am and what I have done,
 * then the projects that let you check it.
 *
 * Every component below is a Server Component — no "use client" at this level, so
 * this whole page ships as static HTML by default. The interactive pieces (the
 * collapsing menu, the screenshot viewer, the recommendations carousel) are
 * self-contained client islands mounted a level down, inside otherwise-static
 * sections.
 */
export default async function Page() {
  // Writing renders only once an article is published; the sections after it
  // number themselves from that, so the labels never skip.
  const hasWriting = (await getArticles()).length > 0;
  const next = hasWriting ? 7 : 6;
  return (
    <main>
      <JsonLd data={profileJsonLd()} />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Work />
      <Writing />
      <Testimonials number={next} />
      <Contact number={next + 1} />
    </main>
  );
}
