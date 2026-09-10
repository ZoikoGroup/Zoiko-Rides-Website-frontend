import {
  Accessibility,
  AirportRides,
  FAQ,
  GoodToKnow,
  HowItWorks,
  Journey,
  Lifecycle,
  Milestones,
  ReadyWhenYouAre,
  RideOptions,
  SafetyTrust,
} from "@/components/how-it-works";

export default function Page() {
  return (
    <main>
      <HowItWorks />
      <Journey />
      <Lifecycle />
      <Milestones />
      <RideOptions />
      <GoodToKnow />
      <Accessibility />
      <SafetyTrust />
      <AirportRides />
      <FAQ />
      <ReadyWhenYouAre />
    </main>
  );
}