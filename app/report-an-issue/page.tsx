import { Metadata } from "next";
import {
  ReportHeroSection,
  EmergencyCheckSection,
  SevenTopicsSection,
  TripContextSelectionSection,
  DetailsThatMatchYourTopicSection,
  EvidenceAndAttachmentsSection,
  AccessibilityIssueFlowSection,
  FareAndFinancialTruthSection,
  ReviewSubmitAndStatusSection,
  ReportIssueFaqSection,
  CriticalDesignLocksSection,
  ReportIssueFinalCtaSection,
} from "@/components/report-an-issue";

export const metadata: Metadata = {
  title: "Report an Issue and Get Support | Zoiko Rides",
  description:
    "Need help with a ride? Report your issue to Zoiko Rides and provide details so the support team can review your concern and assist you.",
};

export default function ReportAnIssuePage() {
  return (
    <main className="min-h-screen bg-white">
      <ReportHeroSection />
      <EmergencyCheckSection />
      <SevenTopicsSection />
      <TripContextSelectionSection />
      <DetailsThatMatchYourTopicSection />
      <EvidenceAndAttachmentsSection />
      <AccessibilityIssueFlowSection />
      <FareAndFinancialTruthSection />
      <ReviewSubmitAndStatusSection />
      <ReportIssueFaqSection />
      <CriticalDesignLocksSection />
      <ReportIssueFinalCtaSection />
    </main>
  );
}
