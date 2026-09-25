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
  title: "Driver Earnings & Payments | Zoiko Rides",
  description:
    "Learn how Zoiko Rides driver earnings and payments work, including payouts, balances, deductions, payment timing, and account information.",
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
