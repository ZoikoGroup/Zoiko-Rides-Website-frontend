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

export default function Page() {
  return (
    <main className="w-full min-h-screen bg-stone-100 overflow-x-hidden">
      <Airport />
      <Steps />
      <Status />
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