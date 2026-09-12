import type { Metadata } from "next";
import {
  PartnerSupportHero,
  UrgentSafetyBanner,
  SupportTopicsSection,
  WhatHappensAfterSubmitSection,
  SupportCanAndCannotSection,
  RelatedResourcesSection,
  PartnerSupportFaqSection,
} from "@/components/fleet-and-partner-support";

export const metadata: Metadata = {
  title: "Fleet & Partner Support | Zoiko Rides",
  description:
    "Find operational, technical, account, compliance, settlement, and quality support for your fleet or transport partnership with Zoiko Rides.",
};

export default function FleetAndPartnerSupportPage() {
  return (
    <div className="font-sans">
      <PartnerSupportHero />
      <UrgentSafetyBanner />
      <SupportTopicsSection />
      <WhatHappensAfterSubmitSection />
      <SupportCanAndCannotSection />
      <RelatedResourcesSection />
      <PartnerSupportFaqSection />
    </div>
  );
}
