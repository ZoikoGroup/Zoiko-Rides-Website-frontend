import type { Metadata } from "next";
import {
  AirportAlternativesBanner,
  AlternativesHeroSection,
  UnconfirmedDetailsSection,
  HelpTopicsSection,
  MustHavesAndFlexibilitySection,
  MatchingOptionsSection,
  OptionControlFlowSection,
  NextStepActionsSection,
  SupportShareDetailsSection,
  AlternativesFaqSection,
  KeepOriginalRequestFinalCtaSection,
} from "@/components/airport-alternatives";

export const metadata: Metadata = {
  title: "Airport Ride Alternatives & Options | Zoiko Rides",
  description:
    "Explore eligible vehicle and pickup time alternatives for your airport ride with Zoiko Rides. Review must-have requirements and adjust flexibility without re-entering trip details.",
};

export default function AirportAlternativesPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <AirportAlternativesBanner />
      <AlternativesHeroSection />
      <UnconfirmedDetailsSection />
      <HelpTopicsSection />
      <MustHavesAndFlexibilitySection />
      <MatchingOptionsSection />
      <OptionControlFlowSection />
      <NextStepActionsSection />
      <SupportShareDetailsSection />
      <AlternativesFaqSection />
      <KeepOriginalRequestFinalCtaSection />
    </div>
  );
}
