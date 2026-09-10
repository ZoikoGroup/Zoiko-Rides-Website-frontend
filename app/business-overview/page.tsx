import type { Metadata } from "next";
import {
  BusinessHeroSection,
  NotSureWhereToStartSection,
  CapabilitiesSection,
  BookTeamAndGuestSection,
  ScheduledTravelSection,
  TravelControlsSection,
  CostAllocationSection,
  PrivacyBoundariesSection,
  AccountSetupSection,
  WhereToGoNextSection,
  BusinessFaqSection,
  BusinessFinalCtaSection,
} from "@/components/business-overview";

export const metadata: Metadata = {
  title: "Business Overview | Zoiko Rides for Business",
  description:
    "Manage travel for your whole team with organization-level ride tools for booking, guests, scheduling, travel controls, billing and administration.",
};

export default function BusinessOverviewPage() {
  return (
    <div className="font-sans">
      <BusinessHeroSection />
      <NotSureWhereToStartSection />
      <CapabilitiesSection />
      <BookTeamAndGuestSection />
      <ScheduledTravelSection />
      <TravelControlsSection />
      <CostAllocationSection />
      <PrivacyBoundariesSection />
      <AccountSetupSection />
      <WhereToGoNextSection />
      <BusinessFaqSection />
      <BusinessFinalCtaSection />
    </div>
  );
}
