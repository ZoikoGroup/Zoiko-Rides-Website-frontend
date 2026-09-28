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
  title: "Privacy Policy and Data Protection | Zoiko Rides",
  description:
    "Read the Zoiko Rides privacy policy to understand personal data collection, use, sharing, security, retention, and the privacy rights available to users.",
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
