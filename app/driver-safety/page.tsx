import type { Metadata } from "next";
import {
  DriverSafetyHeroSection,
  FiveMomentsSafetyJourneySection,
  UrgentSafetySosPrioritySection,
  BeforeGoingOnlineReadinessSection,
  PickupNavigationVerificationSection,
  DuringTripCanonicalSafetySection,
  EvidencePreservedSafetyCaseSection,
  ClaimsBoundaryThreeDomainsSection,
  PrivacyRoleScopedAccessSection,
  AccessibilityWcagSection,
  WhereToGoRoutingTableSection,
  DriverSafetyFaqSection,
  DriverSafetyFinalCtaSection,
} from "@/components/driver-safety";

export const metadata: Metadata = {
  title: "Driver Safety Information and Support | Zoiko Rides",
  description:
    "Learn about Zoiko Rides driver safety features, support tools, and resources designed to help drivers stay informed and prepared on the road.",
};

export default function DriverSafetyPage() {
  return (
    <main className="w-full overflow-hidden">
      <DriverSafetyHeroSection />
      <FiveMomentsSafetyJourneySection />
      <UrgentSafetySosPrioritySection />
      <BeforeGoingOnlineReadinessSection />
      <PickupNavigationVerificationSection />
      <DuringTripCanonicalSafetySection />
      <EvidencePreservedSafetyCaseSection />
      <ClaimsBoundaryThreeDomainsSection />
      <PrivacyRoleScopedAccessSection />
      <AccessibilityWcagSection />
      <WhereToGoRoutingTableSection />
      <DriverSafetyFaqSection />
      <DriverSafetyFinalCtaSection />
    </main>
  );
}
