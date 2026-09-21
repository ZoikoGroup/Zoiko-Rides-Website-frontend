import { Metadata } from "next";
import {
  PrivacyHeroSection,
  PrivacyAtAGlanceSection,
  PrivacyApplicabilitySection,
  PrivacyDataCategoriesSection,
  PrivacySourcesAndUseSection,
  PrivacyLocationMobilitySection,
  PrivacySharingRetentionSection,
  PrivacyRightsRequestsSection,
  PrivacyConsentSecuritySection,
  PrivacyInternationalAiSection,
  PrivacyFaqSection,
} from "@/components/privacy";

export const metadata: Metadata = {
  title: "Privacy Notice | Zoiko Rides",
  description:
    "Understand how Zoiko Rides handles personal data, what we collect, why, who it's shared with, and your privacy rights and choices.",
};

export default function PrivacyPage() {
  return (
    <main>
      <PrivacyHeroSection />
      <PrivacyAtAGlanceSection />
      <PrivacyApplicabilitySection />
      <PrivacyDataCategoriesSection />
      <PrivacySourcesAndUseSection />
      <PrivacyLocationMobilitySection />
      <PrivacySharingRetentionSection />
      <PrivacyRightsRequestsSection />
      <PrivacyConsentSecuritySection />
      <PrivacyInternationalAiSection />
      <PrivacyFaqSection />
    </main>
  );
}
