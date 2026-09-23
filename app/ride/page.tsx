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
  title: "Ride with Zoiko Rides | Zoiko Rides",
  description:
    "Request a ride now or plan ahead where available, with clear pricing, safety context and trip status.",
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
