import type { Metadata } from "next";
import {
  BusinessPricingHeroSection,
  WhoThisIsForSection,
  HowPricingWorksSection,
  WhatsIncludedSection,
  RideUsageSection,
  PricingBillingSection,
  ContractSlaSection,
  PricingTwoWaysSection,
  PricingFaqSection,
  PricingFinalCtaSection,
} from "@/components/business-pricing";

export const metadata: Metadata = {
  title: "Business Pricing | Zoiko Rides for Business",
  description:
    "Review current Business pricing information and what's included. Exact ride charges, taxes, fees, availability and contract terms for your organization.",
};

export default function BusinessPricingPage() {
  return (
    <div className="font-sans">
      <BusinessPricingHeroSection />
      <WhoThisIsForSection />
      <HowPricingWorksSection />
      <WhatsIncludedSection />
      <RideUsageSection />
      <PricingBillingSection />
      <ContractSlaSection />
      <PricingTwoWaysSection />
      <PricingFaqSection />
      <PricingFinalCtaSection />
    </div>
  );
}
