import type { Metadata } from "next";
import {
  FleetHeroSection,
  WhoThisPartnershipIsForSection,
  HowPartnershipWorksSection,
  ChooseConnectionModelSection,
  WhatOnboardingCoversSection,
  PrepareDriversAndVehiclesSection,
  ManageAvailabilitySection,
  QualityAndServiceAssuranceSection,
  EarningsSettlementReconciliationSection,
  SeeDailyOperationsSection,
  MarketAvailabilitySection,
  SafetyAccessibilitySupportSection,
  FleetFaqSection,
  FleetFinalCtaSection,
} from "@/components/fleets-and-transport-partners";

export const metadata: Metadata = {
  title: "Fleets & Transport Partners | Zoiko Rides",
  description:
    "Bring your fleet into a governed mobility network. Qualified fleet operators and transport partners can work with Zoiko through approved integration or managed operating models.",
};

export default function FleetsAndTransportPartnersPage() {
  return (
    <div className="font-sans">
      <FleetHeroSection />
      <WhoThisPartnershipIsForSection />
      <HowPartnershipWorksSection />
      <ChooseConnectionModelSection />
      <WhatOnboardingCoversSection />
      <PrepareDriversAndVehiclesSection />
      <ManageAvailabilitySection />
      <QualityAndServiceAssuranceSection />
      <EarningsSettlementReconciliationSection />
      <SeeDailyOperationsSection />
      <MarketAvailabilitySection />
      <SafetyAccessibilitySupportSection />
      <FleetFaqSection />
      <FleetFinalCtaSection />
    </div>
  );
}
