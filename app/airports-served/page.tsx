import type { Metadata } from "next";
import {
  HeroSection,
  SupportingPhotosSection,
  PublicationStatesSection,
  FindAirportSection,
  SearchResultsSection,
  CoverageMeaningSection,
  NoMatchSection,
  NextStepsSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/airports-served";

export const metadata: Metadata = {
  title: "Airports Served & Coverage | Zoiko Rides",
  description:
    "Check airports served by Zoiko Rides and search the directory by airport name, city or code to view current service availability, coverage and scope.",
};

export default function AirportsServedPage() {
  return (
    <main className="flex flex-col">
      <div className="order-1">
        <HeroSection />
      </div>
      <div className="order-2">
        <SupportingPhotosSection />
      </div>
      {/* Mobile shows the search before the service-state legend; desktop shows the reverse. */}
      <div className="order-3 lg:order-4">
        <FindAirportSection />
      </div>
      <div className="order-4 lg:order-3">
        <PublicationStatesSection />
      </div>
      <div className="order-5">
        <SearchResultsSection />
      </div>
      <div className="order-6">
        <CoverageMeaningSection />
      </div>
      <div className="order-7">
        <NoMatchSection />
      </div>
      <div className="order-8">
        <NextStepsSection />
      </div>
      <div className="order-9">
        <FaqSection />
      </div>
      <div className="order-10">
        <FinalCtaSection />
      </div>
    </main>
  );
}
