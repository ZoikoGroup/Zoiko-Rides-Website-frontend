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
    <div className="font-sans [&_h1]:[font-family:var(--font-body),sans-serif] [&_h2]:[font-family:var(--font-body),sans-serif] [&_h3]:[font-family:var(--font-body),sans-serif] [&_h4]:[font-family:var(--font-body),sans-serif] [&_h5]:[font-family:var(--font-body),sans-serif] [&_h6]:[font-family:var(--font-body),sans-serif]">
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
