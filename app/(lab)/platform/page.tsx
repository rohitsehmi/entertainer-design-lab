import type { Metadata } from "next";
import { PlatformLab } from "@/components/labs/PlatformLab";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Platforms" };

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        title="Platforms"
        dek="One redeem decision. The web dialog runs. iOS and Android are sketches."
      />
      <PlatformLab />
    </>
  );
}