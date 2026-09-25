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
  title: "Fleet & Transport Partners | Zoiko Rides",
  description:
    "Discover fleet and transport partners with Zoiko Rides. Explore partnership opportunities, onboarding, integration, compliance, service quality, and support.",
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
