import type { Metadata } from "next";
import { Presentation } from "@/components/labs/Presentation";
import AuditPage from "../(lab)/audit/page";
import ComponentsPage from "../(lab)/components/page";
import FoundationsPage from "../(lab)/foundations/page";
import JourneyPage from "../(lab)/journey/page";
import MotionPage from "../(lab)/motion/page";
import PlatformPage from "../(lab)/platform/page";

export const metadata: Metadata = { title: "Presentation" };

export default function PresentPage() {
  return (
    <Presentation
      slides={[
        <AuditPage key="audit" />,
        <FoundationsPage key="foundations" />,
        <ComponentsPage key="components" />,
        <PlatformPage key="platforms" />,
        <MotionPage key="motion" />,
        <JourneyPage key="journey" />,
      ]}
    />
  );
}
