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
  title: "Business Guest Ride Services | Zoiko Rides",
  description:
    "Arrange guest ride services with Zoiko Rides for clients, candidates, and visitors, with convenient business transportation, booking, and support options.",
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
