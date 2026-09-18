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
  title: "Report a Non-Emergency Safety or Service Issue | Zoiko Rides",
  description:
    "Report a non-emergency issue with a ride, fare, vehicle, or accessibility. Structured, transparent intake with real-time case tracking.",
};

export default function SafetyReportPage() {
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
