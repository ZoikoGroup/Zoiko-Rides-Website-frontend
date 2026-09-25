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
  title: "Fleet Operator Partnerships | Zoiko Rides",
  description:
    "Join Zoiko Rides as a qualified fleet operator. Explore API federation, connector integration, onboarding, vehicle eligibility, and service standards.",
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
