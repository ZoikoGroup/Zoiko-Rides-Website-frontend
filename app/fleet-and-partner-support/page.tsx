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
  title: "Fleet & Transport Partner Support | Zoiko Rides",
  description:
    "Get fleet and transport partner support from Zoiko Rides for operational, technical, access, compliance, settlement, quality, incident, and account-related issues.",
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
