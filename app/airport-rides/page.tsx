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
    <main>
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