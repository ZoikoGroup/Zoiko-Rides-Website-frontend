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
  title: "Community Guidelines and Safety | Zoiko Rides",
  description:
    "Read the Zoiko Rides Community Guidelines for riders and drivers, covering respectful conduct, safety, prohibited behavior, reporting, and account standards.",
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
