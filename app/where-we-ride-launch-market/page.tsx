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
