import type { Metadata } from "next";
import {
  VehiclesHeroSection,
  RequirementsGlanceSection,
  DocumentsSection,
  ConditionExpectationsSection,
  CapabilityAccessibilitySection,
  VehiclePathSection,
  VerificationFlowSection,
  DriverComparisonSection,
  VehicleSafetySection,
  VehiclesFaqSection,
  VehiclesFinalCtaSection,
} from "@/components/zoiko_rides-vechicles";

export const metadata: Metadata = {
  title: "Rideshare Vehicle Requirements | Zoiko Rides",
  description:
    "Explore rideshare vehicle requirements with Zoiko Rides, including registration, insurance, inspections, safety, capacity, and ride product eligibility.",
};

export default function VehicleRequirementsPage() {
  return (
    <div className="font-sans [&_h1]:[font-family:var(--font-body),sans-serif] [&_h2]:[font-family:var(--font-body),sans-serif] [&_h3]:[font-family:var(--font-body),sans-serif] [&_h4]:[font-family:var(--font-body),sans-serif] [&_h5]:[font-family:var(--font-body),sans-serif] [&_h6]:[font-family:var(--font-body),sans-serif]">
      <VehiclesHeroSection />
      <RequirementsGlanceSection />
      <DocumentsSection />
      <ConditionExpectationsSection />
      <CapabilityAccessibilitySection />
      <VehiclePathSection />
      <VerificationFlowSection />
      <DriverComparisonSection />
      <VehicleSafetySection />
      <VehiclesFaqSection />
      <VehiclesFinalCtaSection />
    </div>
  );
}
