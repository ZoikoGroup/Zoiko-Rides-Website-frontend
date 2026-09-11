import type { Metadata } from "next";
import {
  FleetHeroSection,
  IsThisForYouSection,
  PeopleAndVehiclesSection,
  ConnectionPathSection,
  FleetOnboardingSection,
  QualitySlaGovernanceSection,
  FleetServiceAssuranceSection,
  EarningsSettlementTruthSection,
  ShiftsCapacityJobsSection,
  FleetRequirementsPreviewSection,
  FleetWhatHappensNextSection,
  FleetAlreadyOperatingSection,
  FleetFinalCtaSection,
} from "@/components/fleet-operators";

export const metadata: Metadata = {
  title: "Fleet Operators | Zoiko Rides",
  description:
    "Connect your fleet to a governed mobility network. Qualified fleet operators may participate through approved API federation, connector integration, or a Zoiko-managed operating path.",
};

export default function FleetOperatorsPage() {
  return (
    <div className="font-sans">
      <FleetHeroSection />
      <IsThisForYouSection />
      <PeopleAndVehiclesSection />
      <ConnectionPathSection />
      <FleetOnboardingSection />
      <QualitySlaGovernanceSection />
      <FleetServiceAssuranceSection />
      <EarningsSettlementTruthSection />
      <ShiftsCapacityJobsSection />
      <FleetRequirementsPreviewSection />
      <FleetWhatHappensNextSection />
      <FleetAlreadyOperatingSection />
      <FleetFinalCtaSection />
    </div>
  );
}
