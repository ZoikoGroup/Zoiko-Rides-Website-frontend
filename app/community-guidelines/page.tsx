import type { Metadata } from "next";
import {
  HeroSection,
  UrgentSafetyStripSection,
  WhoGuidelinesApplyToSection,
  GuidelinePrinciplesSection,
  ApprovedRuleCardsSection,
  AccessibilityAssistanceSection,
  TripIdentityPlatformIntegritySection,
  DriversFleetsBusinessSection,
  ReportingEvidenceReviewAppealsSection,
  DomainBoundarySection,
  PrivacySection,
  VersionHistorySection,
  FaqSection,
  FinalCtaSection,
} from "@/components/community-guidelines";

export const metadata: Metadata = {
  title: "Community Guidelines | Zoiko Rides",
  description:
    "The standards everyone on Zoiko rides and drives by. What's expected of riders, drivers, guests, fleets and business users — how reports get reviewed, how appeals work, and where urgent safety and everyday support each belong.",
};

export default function CommunityGuidelinesPage() {
  return (
    <main className="w-full overflow-hidden">
      <HeroSection />
      <UrgentSafetyStripSection />
      <WhoGuidelinesApplyToSection />
      <GuidelinePrinciplesSection />
      <ApprovedRuleCardsSection />
      <AccessibilityAssistanceSection />
      <TripIdentityPlatformIntegritySection />
      <DriversFleetsBusinessSection />
      <ReportingEvidenceReviewAppealsSection />
      <DomainBoundarySection />
      <PrivacySection />
      <VersionHistorySection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
