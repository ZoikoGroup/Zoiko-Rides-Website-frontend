import type { Metadata } from "next";
import {
  Airport,
  Flight,
  GetApp,
  PickupGuide,
  Pricing,
  Questions,
  Readiness,
  ReadyToPlanAirportRide,
  RideOptions,
  Safety,
  Status,
  Steps,
  TripStatus,
} from "@/components/airport-rides";

export const metadata: Metadata = {
  title: "Airport Rides, Pickups and Drop-Offs | Zoiko Rides",
  description:
    "Book airport rides with Zoiko Rides for pickups and drop-offs. Check airport availability, review ride options, pricing and pickup guidance before booking.",
};

export default function Page() {
  return (
    <main className="w-full min-h-screen bg-stone-100 overflow-x-hidden">
      <Airport />
      <Status />
       <Steps />
      <Flight />
      <Readiness />
      <PickupGuide />
      <RideOptions />
      <Pricing />
      <TripStatus />
      <Safety />
      <GetApp />
      <Questions />
      <ReadyToPlanAirportRide />
    </main>
  );
}