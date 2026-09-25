import type { Metadata } from "next";
import {
  TalkToSalesHeroSection,
  WhatCanWeDiscussSection,
  ExistingCustomerBannerSection,
  StartConversationFormSection,
  OnlyIfRelevantSection,
  DataBoundaryNoticeSection,
  HonestSubmissionStatesSection,
  HowConversationWorksSection,
  TalkToSalesFaqSection,
  TalkToSalesFinalCtaSection,
} from "@/components/business-talk-to-sales";

export const metadata: Metadata = {
  title: "Talk to Our Business Mobility Sales Team | Zoiko Rides",
  description:
    "Start a conversation with Zoiko Rides about business mobility. Share a small amount of context so our sales team can connect you with the right person today.",
};

export default function BusinessTalkToSalesPage() {
  return (
    <main className="w-full overflow-hidden">
      <TalkToSalesHeroSection />
      <WhatCanWeDiscussSection />
      <ExistingCustomerBannerSection />
      <StartConversationFormSection />
      <OnlyIfRelevantSection />
      <DataBoundaryNoticeSection />
      <HonestSubmissionStatesSection />
      <HowConversationWorksSection />
      <TalkToSalesFaqSection />
      <TalkToSalesFinalCtaSection />
    </main>
  );
}
