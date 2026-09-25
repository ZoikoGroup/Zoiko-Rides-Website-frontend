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
  title: "Regulatory Disclosures and Information | Zoiko Rides",
  description:
    "Find regulatory and compliance information from Zoiko Rides, including legal notices, regulatory requirements, policies, disclosures, and relevant details.",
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
