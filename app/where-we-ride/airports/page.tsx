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
  title: "Airport Rides | Zoiko Rides",
  description: "Airport rides, with clear guidance before you travel.",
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
