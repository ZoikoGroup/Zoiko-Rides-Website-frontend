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
  title: "Driver App | Driver Resources | Zoiko Rides",
  description:
    "Explore the Zoiko Rides Driver App. Manage availability, review upfront ride offers, navigate seamlessly, track earnings and payouts, and access 24/7 driver safety controls.",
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
