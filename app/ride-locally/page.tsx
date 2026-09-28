import type { Metadata } from "next";
import {
  HeroSection,
  CoverageCheckerSection,
  RideNowVsScheduleSection,
  PickupDestinationGuidanceSection,
  HowLocalRidesWorkSection,
  AccessibilityAssistanceSection,
  AccessibilityAssistanceMobileSection,
  TrustCardsSection,
  SafetyNetworkSection,
  FaqSection,
  RelatedDestinationsSection,
  FinalCtaSection,
} from "@/components/where-we-ride-ride-locally";

export const metadata: Metadata = {
  title: "Driver Requirements and Local Availability | Zoiko Rides",
  description:
"Check where you can drive with Zoiko Rides, review local driver requirements, and follow approved onboarding when applications are open in your area."
};

export default function WhereWeRideRideLocallyPage() {
  return (
    <main className="flex w-full flex-col overflow-hidden">
      <HeroSection />
      <CoverageCheckerSection />
      <RideNowVsScheduleSection />
      <PickupDestinationGuidanceSection />
      <HowLocalRidesWorkSection />
      <AccessibilityAssistanceSection />
      <AccessibilityAssistanceMobileSection />
      <TrustCardsSection />
      <SafetyNetworkSection />
      <FaqSection />
      <RelatedDestinationsSection />
      <FinalCtaSection />
    </main>
  );
}
