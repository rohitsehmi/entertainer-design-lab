import type { Metadata } from "next";
import { ComponentLab } from "@/components/labs/ComponentLab";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <>
      <PageHeader
        title="Components"
        dek="Offer card, membership card, filters, dialog, redemption feedback."
      />
      <ComponentLab />
    </>
  );
}
