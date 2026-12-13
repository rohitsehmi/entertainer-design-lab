import type { Metadata } from "next";
import { JourneyLab } from "@/components/labs/JourneyLab";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Journey" };

export default function JourneyPage() {
  return (
    <>
      <PageHeader
        title="Journey"
        dek="Discovery, a place, one offer, then feedback. Sample places. Nothing is sent."
      />
      <JourneyLab />
    </>
  );
}
