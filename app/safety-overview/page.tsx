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
  title: "Safety Overview | Zoiko Rides",
  description:
    "Safety designed into every stage of the ride. Understand how Zoiko Rides separates urgent safety from general support, preserves incident evidence, supports human review, and treats accessibility as a core requirement.",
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
