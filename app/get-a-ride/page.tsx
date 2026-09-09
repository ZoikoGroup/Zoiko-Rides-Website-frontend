import {
  Accessibility,
  AfterRequest,
  Availability,
  GetARide,
  HowItWorks,
  PickupPrivacy,
  Pricing,
  RideFAQ,
  RideOptionsPreview,
  Safety,
  YoureNeverStuck,
} from "@/components/get-a-ride";

export default function Page() {
  return (
    <main>
      <GetARide />
      <Availability />
      <HowItWorks />
      <RideOptionsPreview />
      <Accessibility />
      <Safety />
      <Pricing />
      <PickupPrivacy />
      <AfterRequest />
      <YoureNeverStuck />
      <RideFAQ />
    </main>
  );
}