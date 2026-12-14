/**
 * PLACEHOLDER BODY. This text only exists to preview the article layout:
 * headings, lists, quotes, inline code and a block of parser output. The real
 * article replaces all of it.
 */
export default function ResumePdfsVsTheParsers() {
  return (
    <>
      <aside className="article-note">
        Placeholder copy. This page previews the article layout; the real text
        replaces everything below.
      </aside>

      <p>
        A resume is read twice before a person ever sees it. First a parser
        pulls the text out of the PDF, then a search index or a screening model
        reads whatever the parser produced. If the first step mangles the text,
        the second step never had a chance, and nobody tells you.
      </p>
      <p>
        So I took one resume, the one on this site, and ran it through five PDF
        text extractors. Same file every time. The question was simple: what
        comes out the other side?
      </p>

      <h2>Why the PDF is the problem</h2>
      <p>
        A PDF doesn&rsquo;t store sentences. It stores glyphs at positions on a
        page. Reading order, paragraphs and columns are things an extractor has
        to guess back from those positions, and every extractor guesses a little
        differently.
      </p>
      <ul>
        <li>
          Two-column layouts can come out interleaved, one line from each column
          at a time.
        </li>
        <li>
          Ligatures like <code>fi</code> and <code>fl</code> can turn into a
          single unknown character, so &ldquo;profile&rdquo; stops matching a
          search for &ldquo;profile.&rdquo;
        </li>
        <li>
          Text drawn as outlines instead of a font extracts as nothing at all.
        </li>
      </ul>

      <h2>What one extractor gave back</h2>
      <p>
        Here is the kind of thing a parser hands to the next step. This block is
        a stand-in for real output, which the finished article will show as a
        carousel of screenshots, one per extractor.
      </p>
      <pre>
        <code>{`OAK COOPER Senior Frontend / Fullstack
Engineer EXPERIENCE SKILLS
ACV Auctions 2022–2026 Vue · Angular ·
Built features across the Vue app TypeScript
and the NestJS/GraphQL services`}</code>
      </pre>
      <p>
        Nothing in that block is wrong, exactly. Every word is there. But the
        skills column has bled into the job history, and a screening step that
        reads it top to bottom gets a different story than the one on the page.
      </p>

      <blockquote>
        <p>
          A layout that looks meticulous to a person can read as noise to a
          machine. The fix isn&rsquo;t to make it ugly; it&rsquo;s to make the
          reading order unambiguous.
        </p>
      </blockquote>

      <h2>What survived all five</h2>
      <p>
        The layouts that came through cleanly had a few things in common: one
        reading column, real text rather than outlines, and section headings set
        as their own lines. The rest of this article walks through each
        extractor and what it did.
      </p>
      <p>
        If you send a designed resume, keep a plain one beside it. Upload the
        plain one to application forms, and send the designed one to people.
      </p>
    </>
  );
}
