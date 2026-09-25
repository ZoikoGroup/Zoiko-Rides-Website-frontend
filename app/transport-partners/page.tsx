import type { Metadata } from "next";
import {
  TransportHeroSection,
  TransportIntegrationPathSection,
  TransportPartnerTypesSection,
  TransportOnboardingJourneySection,
  PartnerQualityFirewallSection,
  TransportRequirementsSection,
  TransportEarningsSettlementSection,
  TransportFaqSection,
  TransportAlreadyOperatingSection,
  TransportFinalCtaSection,
} from "@/components/transport-partners";

export const metadata: Metadata = {
  title: "Become a Transport Partner | Zoiko Rides",
  description:
    "Join Zoiko Rides as a transport partner and explore fleet opportunities, technology integration, onboarding, compliance, and reliable mobility solutions.",
};

export default function TransportPartnersPage() {
  return (
    <div className="font-sans">
      <TransportHeroSection />
      <TransportIntegrationPathSection />
      <TransportPartnerTypesSection />
      <TransportOnboardingJourneySection />
      <PartnerQualityFirewallSection />
      <TransportRequirementsSection />
      <TransportEarningsSettlementSection />
      <TransportFaqSection />
      <TransportAlreadyOperatingSection />
      <TransportFinalCtaSection />
    </div>
  );
}
