import type { Metadata } from "next";
import {
  AccessibilityStatementHeroSection,
  AccessibilityStatementApproachSection,
  AccessibilityStatementDigitalDesignSection,
  AccessibilityStatementRideAssistanceSection,
  AccessibilityStatementEvidenceConformanceSection,
  AccessibilityStatementKnownBarriersSection,
  AccessibilityStatementThirdPartySection,
  AccessibilityStatementReportBarrierSection,
  AccessibilityStatementPrivacySection,
  AccessibilityStatementTestingImprovementSection,
  AccessibilityStatementHistorySection,
  AccessibilityStatementFaqSection,
} from "@/components/accessibility-statement";

export const metadata: Metadata = {
  title: "Accessibility Statement | Zoiko Rides",
  description:
    "This statement explains our current approach to digital accessibility and ride-related assistance, what's been verified so far, known limitations, and how to report a barrier.",
};

export default function AccessibilityStatementPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <AccessibilityStatementHeroSection />
      <AccessibilityStatementApproachSection />
      <AccessibilityStatementDigitalDesignSection />
      <AccessibilityStatementRideAssistanceSection />
      <AccessibilityStatementEvidenceConformanceSection />
      <AccessibilityStatementKnownBarriersSection />
      <AccessibilityStatementThirdPartySection />
      <AccessibilityStatementReportBarrierSection />
      <AccessibilityStatementPrivacySection />
      <AccessibilityStatementTestingImprovementSection />
      <AccessibilityStatementHistorySection />
      <AccessibilityStatementFaqSection />
    </main>
  );
}
