import type { Metadata } from "next";
import {
  HeroSection,
  SafetyPathCardsSection,
  HowSafetyIsDesignedSection,
  DedicatedSafetyCriticalPathSection,
  SafetyOperationsEscalationSection,
  TripContextPrivacyEvidenceSection,
  HumanReviewAiAppealsSection,
  AccessibilityByDesignSection,
  NonInferenceCalloutSection,
  RelatedSafetyAccessibilitySection,
  FaqSection,
  FinalCtaSection,
} from "@/components/safety-overview";

export const metadata: Metadata = {
  title: "Safety and Accessibility Overview | Zoiko Rides",
  description:
    "Learn how Zoiko Rides builds safety into every stage, from urgent incident handling and trip context to accessibility, evidence, privacy, and human review.",
};

export default function SafetyOverviewPage() {
  return (
    <main className="w-full overflow-hidden">
      <HeroSection />
      <SafetyPathCardsSection />
      <HowSafetyIsDesignedSection />
      <DedicatedSafetyCriticalPathSection />
      <SafetyOperationsEscalationSection />
      <TripContextPrivacyEvidenceSection />
      <HumanReviewAiAppealsSection />
      <AccessibilityByDesignSection />
      <NonInferenceCalloutSection />
      <RelatedSafetyAccessibilitySection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
