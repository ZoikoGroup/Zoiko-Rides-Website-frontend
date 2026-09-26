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
  title: "Report a Ride Safety Issue | Zoiko Rides",
  description:
    "Report a ride safety issue to Zoiko Rides. Share details about your concern or incident, so our support team can review the situation and assist you.",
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
