import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "How Zoiko Rides Works | Ride Guide",
  description:
    "Learn how Zoiko Rides works from setting your pickup to completing your trip. See ride options, quotes, booking, driver matching, updates, and support.",
};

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