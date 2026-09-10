import {
  Accessibility,
  Confirm,
  FAQ,
  HowWorks,
  ManageRide,
  Meaning,
  Options,
  PlanAhead,
  Schedule,
  Times,
} from "@/components/schedule-ride";

export default function Page() {
  return (
    <main>
      <Schedule />
      <Times />
      <HowWorks />
      <Options />
      <Confirm />
      <Meaning />
      <ManageRide />
      <Accessibility />
      <PlanAhead />
      <FAQ />
    </main>
  );
}