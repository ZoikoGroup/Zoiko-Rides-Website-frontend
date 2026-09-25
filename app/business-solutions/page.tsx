import type { Metadata } from "next";
import {
  EmployeeTravel,
  FAQ,
  GovernCosts,
  GuestTravel,
  JourneySupport,
  NeedsCompare,
  Setup,
  SolutionMap,
  Solutions,
  StartingPoint,
} from "@/components/business-solutions";

export const metadata: Metadata = {
  title: "Business Transportation Solutions | Zoiko Rides",
  description:
    "Explore Zoiko Rides business transportation solutions for employee travel, guest rides, scheduled transport, travel policies, billing, visibility, and support.",
};

export default function Page() {
  return (
    <main>
      <Solutions />
      <Setup />
      <SolutionMap />
      <EmployeeTravel />
      <GuestTravel />
      <GovernCosts />
      <JourneySupport />
      <NeedsCompare />
      <FAQ />
      <StartingPoint />
    </main>
  );
}