import type { Metadata } from "next";
import {
  DriverAppHeroSection,
  WhatDriverAppIsSection,
  GetReadyBeforeOnlineSection,
  ControlAvailabilitySection,
  HowDriverAppWorksSection,
  UnderstandEarningsSection,
  SafetyAndAccountProtectionsSection,
  GetDriverAppDownloadSection,
  DriverAppFaqSection,
  DriverAppFinalCtaSection,
} from "@/components/driver-resource-drive-app";

export const metadata: Metadata = {
  title: "Driver App Resources | Zoiko Rides",
  description:
    "Use the Zoiko Rides Driver app to manage readiness, availability, ride offers, trips, earnings, payouts, safety and account status in one place.",
};

export default function DriverResourceDriverAppPage() {
  return (
    <div className="font-sans">
      <DriverAppHeroSection />
      <WhatDriverAppIsSection />
      <GetReadyBeforeOnlineSection />
      <ControlAvailabilitySection />
      <HowDriverAppWorksSection />
      <UnderstandEarningsSection />
      <SafetyAndAccountProtectionsSection />
      <GetDriverAppDownloadSection />
      <DriverAppFaqSection />
      <DriverAppFinalCtaSection />
    </div>
  );
}
