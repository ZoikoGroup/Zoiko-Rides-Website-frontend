import type { Metadata } from "next";
import {
  RideAccessibility,
  RideAirport,
  RideApp,
  RideFAQ,
  RideHero,
  RideHowItWorks,
  RidePricing,
  RideReady,
  RideSafety,
  RideSchedule,
  RideTripStages,
  RideYourRides,
} from "@/components/ride";

export const metadata: Metadata = {
  title: "Ride Booking Service | Zoiko Rides",
  description:
    "Looking for easy ride booking? Zoiko Rides lets you request trips, review ride options and pricing, schedule rides and manage your journey with confidence.",
};

export default function Page() {
  return (
    <main className="w-full overflow-x-hidden">
      <RideHero />
      <RideHowItWorks />
      <RidePricing />
      <RideSchedule />
      <RideAirport />
      <RideAccessibility />
      <RideSafety />
      <RideTripStages />
      <RideYourRides />
      <RideApp />
      <RideFAQ />
      <RideReady />
    </main>
  );
}
