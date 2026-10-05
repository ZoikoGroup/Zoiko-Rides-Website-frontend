import type { Metadata } from "next";
import {
  AuthorizedLeasedHeroSection,
  MarketPrepChecklistSection,
  ArrangementsGuideSection,
  VehicleCheckedAreasSection,
  ControlVsCapabilityDarkSection,
  PreparingToVerifiedProcessSection,
  AuthorizedLeasedFaqSection,
  AuthorizedLeasedFinalCtaSection,
} from "@/components/authorized-leased-vehicle";

export const metadata: Metadata = {
  title: "Using an Authorized or Leased Vehicle | Zoiko Rides",
  description:
    "Learn how to drive on the Zoiko Rides platform with an authorized or leased vehicle. Discover market-specific requirements, paperwork checklists, and onboarding steps.",
};

export default function AuthorizedLeasedVehiclePage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <AuthorizedLeasedHeroSection />
      <MarketPrepChecklistSection />
      <ArrangementsGuideSection />
      <VehicleCheckedAreasSection />
      <ControlVsCapabilityDarkSection />
      <PreparingToVerifiedProcessSection />
      <AuthorizedLeasedFaqSection />
      <AuthorizedLeasedFinalCtaSection />
    </div>
  );
}
