import { Metadata } from "next";
import {
  DriveLocallyHeroSection,
  DriveLocallySearchSection,
  PathToBecomingDriverSection,
  DriverRequirementsSection,
  EarningsAndHowTheyWorkSection,
  SafetySupportFairProcessSection,
  ChooseDriverPathwaySection,
  DriveLocallyFaqSection,
  ExploreOtherDestinationsSection,
} from "@/components/where-we-ride-drive-locally";

export const metadata: Metadata = {
  title: "Where We Ride: Drive Locally | Zoiko Rides",
  description:
    "See where you can drive with Zoiko Rides, what you need to start, driver requirements, earnings breakdown, and how to apply.",
};

export default function DriveLocallyPage() {
  return (
    <main>
      <DriveLocallyHeroSection />
      <DriveLocallySearchSection />
      <PathToBecomingDriverSection />
      <DriverRequirementsSection />
      <EarningsAndHowTheyWorkSection />
      <SafetySupportFairProcessSection />
      <ChooseDriverPathwaySection />
      <DriveLocallyFaqSection />
      <ExploreOtherDestinationsSection />
    </main>
  );
}
