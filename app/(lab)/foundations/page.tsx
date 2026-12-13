import type { Metadata } from "next";
import { FoundationsExplorer } from "@/components/labs/FoundationsExplorer";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Foundations" };

export default function FoundationsPage() {
  return (
    <>
      <PageHeader
        title="Foundations"
        dek="Colour, type and space from the public homepage. Dark mode and the product themes are proposals."
      />
      <FoundationsExplorer />
    </>
  );
}
