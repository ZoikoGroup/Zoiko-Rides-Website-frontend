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
  title: "Driver Account & Resources | Zoiko Rides",
  description:
    "Access guidance for your Zoiko Rides driver account, including verification, profile updates, licence requirements, vehicle readiness, and privacy rights.",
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
