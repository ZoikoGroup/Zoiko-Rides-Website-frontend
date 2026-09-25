import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Schedule a Ride in Advance | Zoiko Rides",
  description:
    "Schedule a Ride in advance with Zoiko Rides. Enter your pickup and destination, choose an available time and ride option, then confirm your booking.",
};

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