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