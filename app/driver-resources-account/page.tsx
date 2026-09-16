import type { Metadata } from "next";
import {
  DriverAccountHeroSection,
  WhatDoYouNeedHelpWithSection,
  HowDriverAccountFitsTogetherSection,
  ProfileAndContactInfoSection,
  IdentityVerificationSection,
  LicenceComplianceTrainingSection,
  VehicleAndReadinessSection,
  SecurityDevicesAccessSection,
  RestrictionsAdverseActionsSection,
  PrivacyConsentDataRightsSection,
  DriverAccountFaqSection,
  DriverAccountFinalCtaSection,
} from "@/components/driver-resources-account";

export const metadata: Metadata = {
  title: "Driver Account & Verification | Zoiko Rides",
  description:
    "Understand your Zoiko Rides driver account, verification steps, compliance status, vehicle readiness, restrictions, and data rights.",
};

export default function DriverResourcesAccountPage() {
  return (
    <main className="w-full overflow-hidden">
      <DriverAccountHeroSection />
      <WhatDoYouNeedHelpWithSection />
      <HowDriverAccountFitsTogetherSection />
      <ProfileAndContactInfoSection />
      <IdentityVerificationSection />
      <LicenceComplianceTrainingSection />
      <VehicleAndReadinessSection />
      <SecurityDevicesAccessSection />
      <RestrictionsAdverseActionsSection />
      <PrivacyConsentDataRightsSection />
      <DriverAccountFaqSection />
      <DriverAccountFinalCtaSection />
    </main>
  );
}
