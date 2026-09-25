import type { Metadata } from "next";
import {
  AirportTravelHeroSection,
  WhatsCoveredSection,
  FlightItineraryContextSection,
  ScheduledAssuranceSection,
  PickupAndAccessibilitySection,
  DisruptionsAndRecoverySection,
  PolicyPayerAndSafetySection,
  ContinueFromHereSection,
  AirportTravelFaqSection,
  AirportTravelFinalCtaSection,
} from "@/components/business-airport-travel";

export const metadata: Metadata = {
  title: "Business Airport Travel Planning | Zoiko Rides",
  description:
    "Plan business airport travel with Zoiko Rides using scheduled timing, capacity assurance, flight context, pickup guidance, and disruption support for teams.",
};

export default function BusinessAirportTravelPage() {
  return (
    <main className="w-full overflow-hidden">
      <AirportTravelHeroSection />
      <WhatsCoveredSection />
      <FlightItineraryContextSection />
      <ScheduledAssuranceSection />
      <PickupAndAccessibilitySection />
      <DisruptionsAndRecoverySection />
      <PolicyPayerAndSafetySection />
      <ContinueFromHereSection />
      <AirportTravelFaqSection />
      <AirportTravelFinalCtaSection />
    </main>
  );
}
