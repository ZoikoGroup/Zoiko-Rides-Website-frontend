import ScheduledTravelClient from "@/components/business-scheduled-travel/ScheduledTravelClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scheduled & Recurring Travel | Zoiko Rides Business",
  description:
    "Set up recurring or scheduled rides for regular corporate routes, employee commutes, and advance executive transfers with Zoiko Rides.",
};

export default function BusinessScheduledTravelPage() {
  return (
    <main className="w-full">
      <ScheduledTravelClient />
    </main>
  );
}
