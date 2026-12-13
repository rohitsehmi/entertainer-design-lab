import type { Metadata } from "next";
import { MotionLab } from "@/components/labs/MotionLab";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Motion" };

export default function MotionPage() {
  return (
    <>
      <PageHeader
        title="Motion"
        dek="Motion fades. GSAP moves. Reduced motion stays put."
      />
      <MotionLab />
    </>
  );
}
