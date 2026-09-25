import type { Metadata } from "next";
import {
  AccessBar,
  Accessibility,
  DedicatedFlow,
  Fallback,
  Help,
  Outcome,
  Privacy,
  RideCheck,
  RideSelect,
  RiderSupport,
  SafetyAlert,
} from "@/components/rider-support";

export const metadata: Metadata = {
  title: "Rider Support and Help Center | Zoiko Rides",
  description:
    "Find rider support for Zoiko Rides, including trip issues, bookings, accounts, payments, lost items, and other questions about your ride or account.",
};

export default function Page() {
  return (
    <main>
      <RiderSupport />
      <SafetyAlert />
      <Help />
      <RideCheck />
      <RideSelect />
      <DedicatedFlow />
      <Accessibility />
      <Outcome />
      <Fallback />
      <Privacy />
      <AccessBar />
    </main>
  );
}