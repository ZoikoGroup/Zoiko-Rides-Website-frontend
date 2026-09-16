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
  title: "Partnership Requirements | Zoiko Rides",
  description:
    "Understand what's needed to become a Zoiko Rides fleet or transport partner. Requirements vary by market, jurisdiction and participation model.",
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
