import type { Metadata } from "next";
import {
  HowDrivingWorksHeroSection,
  EightStepDriverJourneySection,
  SafetyAndRestrictionsSection,
  HowDrivingWorksFaqSection,
  HowDrivingWorksFinalCtaSection,
} from "@/components/drive-how-driving-works";

export const metadata: Metadata = {
  title: "How Driving Works | Zoiko Rides",
  description:
    "From checking if you qualify through your first ride and beyond, understand the complete 8-step Zoiko Rides driver journey, safety protocols, earnings, and payouts.",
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
