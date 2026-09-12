import type { Metadata } from "next";
import {
  EarningsHeroSection,
  ThreePartsSection,
  HowEarningsCalculatedSection,
  EarningsComponentsSection,
  BeforeAcceptingSection,
  AfterTripSection,
  HowPayoutsWorkSection,
  StatementsSection,
  DriverFleetPaymentsSection,
  EarningsQuestionsSection,
  TaxesSection,
  ContinueDriverXSection,
  EarningsFaqSection,
  EarningsFinalCtaSection,
} from "@/components/earnings-and-payments";

export const metadata: Metadata = {
  title: "Driver Earnings, Tips & Payouts | Zoiko Rides",
  description:
    "See how driver earnings, tips and payouts work at Zoiko Rides. Understand trip calculations, payout timelines, and earnings statements.",
};

export default function EarningsAndPaymentsPage() {
  return (
    <div className="font-sans">
      <EarningsHeroSection />
      <ThreePartsSection />
      <HowEarningsCalculatedSection />
      <EarningsComponentsSection />
      <BeforeAcceptingSection />
      <AfterTripSection />
      <HowPayoutsWorkSection />
      <StatementsSection />
      <DriverFleetPaymentsSection />
      <EarningsQuestionsSection />
      <TaxesSection />
      <ContinueDriverXSection />
      <EarningsFaqSection />
      <EarningsFinalCtaSection />
    </div>
  );
}
