import type { Metadata } from "next";
import {
  HowDrivingWorksHeroSection,
  EightStepDriverJourneySection,
  SafetyAndRestrictionsSection,
  HowDrivingWorksFaqSection,
  HowDrivingWorksFinalCtaSection,
} from "@/components/drive-how-driving-works";

export const metadata: Metadata = {
  title: "How Driving Works with Zoiko Rides",
  description:
    "Learn how driving works with Zoiko Rides, from checking eligibility and completing onboarding to taking your first ride and understanding each step.",
};

export default function DriveHowDrivingWorksPage() {
  return (
    <main className="w-full overflow-hidden">
      <HowDrivingWorksHeroSection />
      <EightStepDriverJourneySection />
      <SafetyAndRestrictionsSection />
      <HowDrivingWorksFaqSection />
      <HowDrivingWorksFinalCtaSection />
    </main>
  );
}
