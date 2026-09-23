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
  title: "Drive with Zoiko Rides | Zoiko Rides",
  description:
    "See what's required to drive in your market, how earnings and payouts work, and how to get from application to your first ride.",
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
