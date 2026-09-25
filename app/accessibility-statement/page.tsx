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
  title: "Accessibility Statement and Support | Zoiko Rides",
  description:
    "Read the Zoiko Rides accessibility statement to learn about accessibility efforts, inclusive website design, ongoing improvements, and support for users.",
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
