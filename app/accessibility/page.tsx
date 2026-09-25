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
  title: "Accessibility Services and Support | Zoiko Rides",
  description:
    "Learn about Zoiko Rides accessibility options, support services, and ride features designed to help make transportation more accessible for riders.",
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
