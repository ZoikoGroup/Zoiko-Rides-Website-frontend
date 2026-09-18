import { Metadata } from "next";
import {
  LostItemHeroSection,
  UnsafeIncidentBannerSection,
  BeforeYouReportSection,
  RelateToSpecificRideSection,
  DescribeTheItemSection,
  WhatWeDoAndDontShareSection,
  ReportReceivedStatusSection,
  WhatHappensNextSection,
  LostItemFaqSection,
  LostItemFinalCtaSection,
} from "@/components/lost-item";

export const metadata: Metadata = {
  title: "Lost Item Report | Zoiko Rides",
  description:
    "Report an item left during a Zoiko Rides trip. Fast, secure lost and found resolution routed through our specialist support team.",
};

export default function LostItemPage() {
  return (
    <main className="min-h-screen bg-white">
      <LostItemHeroSection />
      <UnsafeIncidentBannerSection />
      <BeforeYouReportSection />
      <RelateToSpecificRideSection />
      <DescribeTheItemSection />
      <WhatWeDoAndDontShareSection />
      <ReportReceivedStatusSection />
      <WhatHappensNextSection />
      <LostItemFaqSection />
      <LostItemFinalCtaSection />
    </main>
  );
}
