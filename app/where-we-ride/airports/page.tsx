import type { Metadata } from "next";
import {
  AirportsHero,
  FindAirport,
  PublishedAirports,
  AccessibilitySection,
  ScheduledRides,
  FeesPricing,
  CoverageAreas,
  WhereWeRideGrid,
  FaqSection,
} from "@/components/where-we-ride-airports";

export const metadata: Metadata = {
  title: "Airport Rides and Travel Guidance | Zoiko Rides",
  description:
    "Find airport rides with Zoiko Rides, review pickup and drop-off guidance, scheduling, flight information, accessibility support, and airport fees.",
};

export default function AirportsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AirportsHero />
      <FindAirport />
      <PublishedAirports />
      <AccessibilitySection />
      <ScheduledRides />
      <FeesPricing />
      <CoverageAreas />
      <WhereWeRideGrid />
      <FaqSection />
    </div>
  );
}
