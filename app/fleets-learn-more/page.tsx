import type { Metadata } from "next";
import {
  LearnMoreHeroSection,
  PartnershipModelsSection,
  ReadinessAreasSection,
  OnboardingStagesSection,
  ServiceQualitySection,
  ModelConnectionTableSection,
  WhatItDoesNotMeanSection,
  MarketNextStepsSection,
  LearnMoreFaqSection,
} from "@/components/fleets-learn-more";

export const metadata: Metadata = {
  title: "Learn how partnering with Zoiko Rides works | Zoiko Rides",
  description: "Explore partnership models, readiness areas, integration options and the next steps for fleets and transport operators.",
};

export default function FleetsLearnMorePage() {
  return (
    <div className="w-full bg-white font-['Inter']">
      {/* 1. Hero Section */}
      <LearnMoreHeroSection />

      {/* 2. Three ways to work with Zoiko Rides */}
      <PartnershipModelsSection />

      {/* 3. Nine areas to prepare before you apply */}
      <ReadinessAreasSection />

      {/* 4. Five stages from first look to launch */}
      <OnboardingStagesSection />

      {/* 5. Service quality is part of how we operate */}
      <ServiceQualitySection />

      {/* 6. How each model connects (Comparison Table) */}
      <ModelConnectionTableSection />

      {/* 7. What learning more doesn’t mean */}
      <WhatItDoesNotMeanSection />

      {/* 8. Check what’s open in your market */}
      <MarketNextStepsSection />

      {/* 9. Frequently asked questions */}
      <LearnMoreFaqSection />
    </div>
  );
}
