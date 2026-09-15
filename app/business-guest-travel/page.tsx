import type { Metadata } from "next";
import {
  GuestTravelHeroSection,
  CommonExamplesSection,
  GuestJourneyWorkflowSection,
  MinimumGuestInfoSection,
  PolicyAndPayerGovernanceSection,
  AccessibilitySafetySupportSection,
  BillingChangesRecoverySection,
  PrivacyBoundariesSection,
  GuestTravelFaqSection,
  GuestTravelFinalCtaSection,
} from "@/components/business-guest-travel";

export const metadata: Metadata = {
  title: "Guest Travel for Business | Zoiko Rides",
  description:
    "Arrange rides for guests without requiring them to install the app. Policy-governed, organization-arranged booking with real-time status and transparent billing.",
};

export default function BusinessGuestTravelPage() {
  return (
    <main className="w-full overflow-hidden">
      <GuestTravelHeroSection />
      <CommonExamplesSection />
      <GuestJourneyWorkflowSection />
      <MinimumGuestInfoSection />
      <PolicyAndPayerGovernanceSection />
      <AccessibilitySafetySupportSection />
      <BillingChangesRecoverySection />
      <PrivacyBoundariesSection />
      <GuestTravelFaqSection />
      <GuestTravelFinalCtaSection />
    </main>
  );
}
