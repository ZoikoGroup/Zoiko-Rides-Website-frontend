import type { Metadata } from "next";
import {
  RegulatoryDisclosuresHeroSection,
  RegulatoryApplicabilitySection,
  RegulatoryDisclosureIndexSection,
  RegulatoryCommercialRolesSection,
  RegulatoryLicencesSection,
  RegulatoryInsuranceClaimsSection,
  RegulatoryPricingTaxSection,
  RegulatoryWorkerAlgorithmicSection,
  RegulatoryPrivacyReportingSection,
  RegulatorySafetyAccessibilitySection,
  RegulatoryChangesHistorySection,
  RegulatoryFaqSection,
} from "@/components/regulatory-disclosures";

export const metadata: Metadata = {
  title: "Regulatory Disclosures | Zoiko Rides",
  description:
    "Approved regulatory, commercial-role and market-specific disclosures that apply to Zoiko Rides — shown for the public context you select.",
};

export default function RegulatoryDisclosuresPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <RegulatoryDisclosuresHeroSection />
      <RegulatoryApplicabilitySection />
      <RegulatoryDisclosureIndexSection />
      <RegulatoryCommercialRolesSection />
      <RegulatoryLicencesSection />
      <RegulatoryInsuranceClaimsSection />
      <RegulatoryPricingTaxSection />
      <RegulatoryWorkerAlgorithmicSection />
      <RegulatoryPrivacyReportingSection />
      <RegulatorySafetyAccessibilitySection />
      <RegulatoryChangesHistorySection />
      <RegulatoryFaqSection />
    </main>
  );
}
