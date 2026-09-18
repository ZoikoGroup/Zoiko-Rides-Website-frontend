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
  title: "Ride Locally | Zoiko Rides",
  description:
    "Start a local ride or check whether your pickup and destination are within a currently published service area. Ride options, price and live availability are confirmed in the ride flow.",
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
