import type { Metadata } from "next";
import {
  CompareHeroSection,
  ActiveTripStatusSection,
  EligibleRideOptionsSection,
  BehindDetailsSection,
  YourSelectionSection,
  TruthOverConversionSection,
  ComparisonVsDiscoverySection,
  CompareOptionsFaqSection,
} from "@/components/compare-ride-options";

export const metadata: Metadata = {
  title: "Compare Ride Options | Zoiko Rides",
  description:
    "Compare ride options with Zoiko Rides. Explore ride types, features, pricing and service details to find the option that fits your journey.",
};

export default function CompareRideOptionsPage() {
  return (
    <div className="font-sans">
      <CompareHeroSection />
      <ActiveTripStatusSection />
      <EligibleRideOptionsSection />
      <BehindDetailsSection />
      <YourSelectionSection />
      <TruthOverConversionSection />
      <ComparisonVsDiscoverySection />
      <CompareOptionsFaqSection />
    </div>
  );
}
