import type { Metadata } from "next";
import {
  HeroSection,
  ContextFilterSection,
  GuidanceStatusSection,
  PickupPointStepsSection,
  SupportingOrientationSection,
  AccessibilitySection,
  AlreadyBookedBanner,
  TwoProblemsSection,
  PickupFaqSection,
} from "@/components/pickup-guide";

export const metadata: Metadata = {
  title: "Airport Pickup Guide | Zoiko Rides",
  description:
    "Find the right airport pickup point with current, source-backed guidance for your terminal, arrival or departure.",
};

export default function PickupGuidePage() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <ContextFilterSection />
      <GuidanceStatusSection />
      <PickupPointStepsSection />
      <SupportingOrientationSection />
      <AccessibilitySection />
      <AlreadyBookedBanner />
      <TwoProblemsSection />
      <PickupFaqSection />
    </main>
  );
}
