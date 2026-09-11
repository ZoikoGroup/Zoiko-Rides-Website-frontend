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
  title: "Transport Partners | Zoiko Rides",
  description:
    "Build supply with a partner-first platform. Bring your transport operation to Zoiko Rides. Choose how to integrate, scale with governed quality, and grow on a trusted platform.",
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
