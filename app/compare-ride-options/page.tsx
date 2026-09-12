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
    "Compare live ride options for your exact trip. Check real-time pricing, vehicle capacity, pickup ETA, and accessibility capabilities.",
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
