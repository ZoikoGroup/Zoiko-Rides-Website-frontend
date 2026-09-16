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
  title: "Driver Safety | Zoiko Rides",
  description:
    "Safety tools and clear process for drivers — before, during and after every trip. Live-trip safety controls, priority SOS trigger, preserved evidence, and human review.",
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
