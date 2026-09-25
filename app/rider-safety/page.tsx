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
  title: "Rider Safety Features and Support | Zoiko Rides",
  description:
    "Discover rider safety at Zoiko Rides, including safety features, support resources, and information to help riders feel informed and supported on every trip.",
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
