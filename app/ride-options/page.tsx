import type { Metadata } from "next";
import {
  Accessibility,
  AvailabilityTiming,
  CompareYourOptions,
  ComparisonWorks,
  FAQ,
  FitCapacity,
  PlanningAhead,
  PriceAndQuote,
  RideOptions,
  TrustContinuity,
} from "@/components/ride-options";

export const metadata: Metadata = {
  title: "Ride Options and Prices | Zoiko Rides",
  description:
    "Compare available ride options for your trip with live pickup times, pricing, capacity, and availability. Enter your destination to see eligible Zoiko Rides.",
};

export default function Page() {
  return (
    <main>
      <RideOptions />
      <ComparisonWorks />
      <CompareYourOptions />
      <PriceAndQuote />
      <AvailabilityTiming />
      <Accessibility />
      <FitCapacity />
      <PlanningAhead />
      <TrustContinuity />
      <FAQ />
    </main>
  );
}