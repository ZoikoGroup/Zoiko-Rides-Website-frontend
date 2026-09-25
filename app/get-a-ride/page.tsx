import type { Metadata } from "next";
import {
  Accessibility,
  AfterRequest,
  Availability,
  GetARide,
  HowItWorks,
  PickupPrivacy,
  Pricing,
  ReadyToGo,
  RideFAQ,
  RideOptionsPreview,
  Safety,
  YoureNeverStuck,
} from "@/components/get-a-ride";

export const metadata: Metadata = {
  title: "Get a Ride and Check Live Ride Availability | Zoiko Rides",
  description:
    "Get a Ride with Zoiko Rides and check live ride availability. Enter your pickup and destination, explore ride options, view pricing, and book your trip today.",
};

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
      <ReadyToGo />
    </main>
  );
}