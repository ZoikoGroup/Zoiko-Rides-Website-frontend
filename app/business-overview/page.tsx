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
  title: "Business Ride Services for Teams | Zoiko",
  description:
    "Zoiko Rides offers business ride services for employee and guest travel, with scheduled rides, travel controls, cost management, billing, and reports too.",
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
