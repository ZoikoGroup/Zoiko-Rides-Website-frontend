import type { Metadata } from "next";
import {
  RiderSafetyHeroSection,
  UrgentHelpBannerSection,
  FourStagesSafetyJourneySection,
  BeforeRideAndPickupSection,
  DuringRideSafetySection,
  SafetyActionStateSection,
  TrustedContactsPrivacySection,
  AccessibilityHumanGovernanceSection,
  ThreeSeparateSafetyDomainsSection,
  RiderSafetyFaqSection,
  RiderSafetyFinalCtaSection,
} from "@/components/rider-safety";

export const metadata: Metadata = {
  title: "Rider Safety & Support | Zoiko Rides",
  description:
    "Safety support for every stage of your ride. Urgent safety guidance, live trip context, scoped sharing, WCAG 2.2 AA accessibility, and human-governed incident resolution.",
};

export default function RiderSafetyPage() {
  return (
    <main className="w-full overflow-hidden">
      <RiderSafetyHeroSection />
      <UrgentHelpBannerSection />
      <FourStagesSafetyJourneySection />
      <BeforeRideAndPickupSection />
      <DuringRideSafetySection />
      <SafetyActionStateSection />
      <TrustedContactsPrivacySection />
      <AccessibilityHumanGovernanceSection />
      <ThreeSeparateSafetyDomainsSection />
      <RiderSafetyFaqSection />
      <RiderSafetyFinalCtaSection />
    </main>
  );
}
