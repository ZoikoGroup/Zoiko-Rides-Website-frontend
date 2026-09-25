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
  title: "Coverage Areas and Service Zones | Zoiko Rides",
  description:
    "Check Zoiko Rides coverage areas, explore available service zones, and see where ride services are currently available in your area and nearby locations.",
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
