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
  title: "Business Pricing & Costs | Zoiko Rides",
  description:
    "Explore Zoiko Rides Business pricing, including ride charges, fees, taxes, billing, and agreement terms that may vary by trip, market, and organization.",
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
