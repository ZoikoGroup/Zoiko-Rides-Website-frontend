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
  title: "Airport Travel for Business | Zoiko Rides",
  description:
    "Plan business airport rides with timing, traveler needs, and fulfillment risk in view. Seamless scheduled assurance, consented flight context, and enterprise policy controls.",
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
