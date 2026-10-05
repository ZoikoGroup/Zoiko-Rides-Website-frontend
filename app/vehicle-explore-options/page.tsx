import type { Metadata } from "next";
import {
  VehicleExploreHeroSection,
  ChooseMarketPromptSection,
  MarketOptionsSection,
  FleetProvidedVehicleGuideSection,
  WhatYouCanDoChecklistSection,
  VehicleChecksAndResourcesSection,
  VehicleExploreFaqSection,
} from "@/components/vehicle-explore-options";

export const metadata: Metadata = {
  title: "Explore Vehicle Options & Pathways | Zoiko Rides",
  description:
    "Explore ways to drive with Zoiko Rides without owning a personal vehicle. Connect with participating independent fleets, start your application in advance, or register for future vehicle programs in your market.",
};

export default function VehicleExploreOptionsPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <VehicleExploreHeroSection />
      <ChooseMarketPromptSection />
      <MarketOptionsSection />
      <FleetProvidedVehicleGuideSection />
      <WhatYouCanDoChecklistSection />
      <VehicleChecksAndResourcesSection />
      <VehicleExploreFaqSection />
    </div>
  );
}
