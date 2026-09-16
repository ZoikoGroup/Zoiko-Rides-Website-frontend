import type { Metadata } from "next";
import {
  HeroSection,
  CoverageCheckerSection,
  PublishedAreasSection,
  HowCoverageWorksSection,
  BoundariesSpecialAreasSection,
  CoverageStatusAndChangesSection,
  NextStepsSection,
  FaqSection,
  SupportTrustSection,
  RelatedDestinationsSection,
} from "@/components/where-we-ride-coverage-area";

export const metadata: Metadata = {
  title: "Coverage Area | Zoiko Rides",
  description:
    "See where Zoiko Rides is currently available. Check your location against published operating zones and explore our current service areas.",
};

export default function WhereWeRideCoverageAreaPage() {
  return (
    <main className="w-full overflow-hidden">
      <HeroSection />
      <CoverageCheckerSection />
      <PublishedAreasSection />
      <HowCoverageWorksSection />
      <BoundariesSpecialAreasSection />
      <CoverageStatusAndChangesSection />
      <NextStepsSection />
      <FaqSection />
      <SupportTrustSection />
      <RelatedDestinationsSection />
    </main>
  );
}
