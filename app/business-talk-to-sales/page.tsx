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
  title: "Talk to Sales | Zoiko Rides for Business",
  description:
    "Tell us what your organization needs from business mobility. A quick conversation with our corporate mobility team to set up policy controls, employee & guest rides, or airport travel.",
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
