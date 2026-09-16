import type { Metadata } from "next";
import {
  AccessibilityHeroSection,
  YourNeedsPersistentVsPerBookingSection,
  CapabilityMatchingSection,
  AccessiblePickupAndWaitingSection,
  CommunicationPreferencesSection,
  ScheduledBusinessGuestSection,
  WhenNoMatchIsAvailableSection,
  AccessibleSosSection,
  PrivacyAndMinimumDisclosureSection,
  NonEmergencyRoutingSection,
  AccessibilityFaqSection,
  AccessibilityFinalCtaSection,
} from "@/components/accessibility";

export const metadata: Metadata = {
  title: "Accessibility | Zoiko Rides",
  description:
    "Accessibility designed into the ride, not bolted on. Set your needs once, get matched against verified vehicle capability, and get the truth when a match isn't available yet.",
};

export default function AccessibilityPage() {
  return (
    <main className="w-full overflow-hidden">
      <AccessibilityHeroSection />
      <YourNeedsPersistentVsPerBookingSection />
      <CapabilityMatchingSection />
      <AccessiblePickupAndWaitingSection />
      <CommunicationPreferencesSection />
      <ScheduledBusinessGuestSection />
      <WhenNoMatchIsAvailableSection />
      <AccessibleSosSection />
      <PrivacyAndMinimumDisclosureSection />
      <NonEmergencyRoutingSection />
      <AccessibilityFaqSection />
      <AccessibilityFinalCtaSection />
    </main>
  );
}
