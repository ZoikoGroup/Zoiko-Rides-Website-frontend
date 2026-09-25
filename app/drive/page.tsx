import type { Metadata } from "next";
import {
  DriveEarnings,
  DriveFAQ,
  DriveFleets,
  DriveGetStarted,
  DriveHero,
  DriveHowItWorks,
  DriveLocations,
  DriveReady,
  DriveRequirements,
  DriveSafety,
  DriveVehicles,
} from "@/components/drive";

export const metadata: Metadata = {
  title: "Rideshare Driver | Drive with Zoiko Rides",
  description:
    "Start driving as a rideshare driver with Zoiko Rides. Explore the application process, vehicle requirements, earnings, payouts and steps to get ready.",
};

export default function Page() {
  return (
    <main className="w-full overflow-x-hidden">
      <DriveHero />
      <DriveGetStarted />
      <DriveRequirements />
      <DriveVehicles />
      <DriveEarnings />
      <DriveFleets />
      <DriveHowItWorks />
      <DriveSafety />
      <DriveLocations />
      <DriveFAQ />
      <DriveReady />
    </main>
  );
}
