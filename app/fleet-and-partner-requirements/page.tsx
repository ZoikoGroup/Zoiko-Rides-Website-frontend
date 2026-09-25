import type { Metadata } from "next";
import {
  PartnershipRequirementsHeroSection,
  MarketSelectorSection,
  CoreRequirementsSection,
  ParticipationModelsSection,
  PageScopeAndGovernanceSection,
  PartnershipRequirementsFaqSection,
  PartnershipRequirementsFinalCtaSection,
} from "@/components/fleet-and-partner-requirements";

export const metadata: Metadata = {
  title: "Fleet and Partner Requirements | Zoiko Rides",
  description:
    "Discover the fleet and partner requirements for working with Zoiko Rides, covering vehicles, drivers, licensing, insurance, and operational standards.",
};

export default function FleetAndPartnerRequirementsPage() {
  return (
    <main className="w-full overflow-hidden">
      <PartnershipRequirementsHeroSection />
      <MarketSelectorSection />
      <CoreRequirementsSection />
      <ParticipationModelsSection />
      <PageScopeAndGovernanceSection />
      <PartnershipRequirementsFaqSection />
      <PartnershipRequirementsFinalCtaSection />
    </main>
  );
}
