import type { Metadata } from "next";
import Link from "next/link";
import { OverviewHero } from "@/components/shell/OverviewHero";
import { labSections } from "@/lib/nav";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <>
      <OverviewHero />

      <nav className="contents" aria-label="Contents">
        {labSections.map((section) => (
          <Link key={section.href} href={section.href} className="contents-link">
            <span className="contents-title type-h2">{section.title}</span>
            <span className="contents-summary type-body">{section.summary}</span>
          </Link>
        ))}
      </nav>

      <section className="section-block measure">
        <h2 className="type-h2">How a claim is marked</h2>
        <ul className="claim-list">
          <li>Verified. A source is named.</li>
          <li>Observed. It was seen.</li>
          <li>Inferred. A reading, not a measurement.</li>
          <li>Proposed. Suggested here.</li>
          <li>Unvalidated. Not checked.</li>
        </ul>
        <p className="overview-note">Named Marquee. Encore is Spotify’s. The trademark is unchecked.</p>
      </section>
    </>
  );
}
