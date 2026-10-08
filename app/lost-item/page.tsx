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
  title: "Lost Item Help and Recovery Guide | Zoiko Rides",
  description:
    "Lost an item during a Zoiko Rides journey? Report it through our support process and learn how to submit your request for help with recovery and next steps.",
};

export default function LostItemPage() {
  return (
    <main className="min-h-screen bg-white scroll-smooth">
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
