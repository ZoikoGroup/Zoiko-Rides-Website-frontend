import type { Metadata } from "next";
import {
  HeroSection,
  StatusBarSection,
  WhatDoesLaunchMeanSection,
  WhatsAvailableAtLaunchSection,
  OperatingCoverageSection,
  RequestARideSection,
  DriveAndManageSection,
  AirportSection,
  SafetyBuiltInSection,
  WhereWeRideSection,
  LaunchMarketFaqSection,
  LaunchMarketFinalCtaSection,
} from "@/components/where-we-ride-launch-market";

export const metadata: Metadata = {
  title: "Launch Market Locations and Availability | Zoiko Rides",
  description:
    "Discover Zoiko Rides launch market locations, review ride availability, and find out where services are launching across supported areas and regions today.",
};

export default function Page() {
  return (
    <main>
      <HeroSection />
      <StatusBarSection />
      <WhatDoesLaunchMeanSection />
      <WhatsAvailableAtLaunchSection />
      <OperatingCoverageSection />
      <RequestARideSection />
      <DriveAndManageSection />
      <AirportSection />
      <SafetyBuiltInSection />
      <WhereWeRideSection />
      <LaunchMarketFaqSection />
      <LaunchMarketFinalCtaSection />
    </main>
  );
}
