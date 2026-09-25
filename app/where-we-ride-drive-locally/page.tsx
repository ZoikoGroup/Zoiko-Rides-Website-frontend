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
  title: "Driver Requirements and Local Availability | Zoiko Rides",
  description:
    "Check where you can drive with Zoiko Rides, review local driver requirements, and follow approved onboarding when applications are open in your area.",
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
