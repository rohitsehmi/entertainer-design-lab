import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "About" };

export default function ApproachPage() {
  return (
    <>
      <PageHeader
        title="About"
        dek="Cursor’s coding agent drafted it. The model was Grok. Rohit reviews it."
      />
      <div className="section-block measure">
        <ul className="rule-list type-body">
          <li>The UAE homepage was read on 9 December 2026 and measured on 10 December 2026.</li>
          <li>TypeScript writes the CSS, the DTCG file, and the iOS and Android token names.</li>
          <li>Five components, a platform comparison, five motion sequences, and a proposed path.</li>
          <li>The dialog is the browser dialog. GSAP moves. Motion fades.</li>
          <li>Expedia, Vemtri and Deesyn stories are not on this site.</li>
        </ul>
        <p className="type-body" style={{ marginTop: "var(--space-24)" }}>
          <Link className="text-link" href="/audit">Audit</Link>
          {" · "}
          <Link className="text-link" href="/foundations">Foundations</Link>
          {" · "}
          <Link className="text-link" href="/components">Components</Link>
          {" · "}
          <Link className="text-link" href="/journey">Journey</Link>
        </p>
      </div>
    </>
  );
}
