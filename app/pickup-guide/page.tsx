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
  title: "How to Find Your Ride Easily | Zoiko Rides",
  description:
    "Learn how to find your Zoiko Rides pickup location, identify your driver and vehicle, and enjoy a smooth pickup experience from start to finish.",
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
