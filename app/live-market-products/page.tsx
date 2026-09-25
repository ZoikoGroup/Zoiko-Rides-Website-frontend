import type { Metadata } from "next";
import {
  HeroSection,
  ConfirmedMarketSection,
  ProductFamiliesSection,
  DetailsSpecSection,
  MarketNoticeBanner,
  WhereProductsLeadSection,
  MarketStatusSection,
  FinalCtaSection,
  FaqSection,
} from "@/components/live-market-products";

export const metadata: Metadata = {
  title: "Live Market Products & Ride Options | Zoiko Rides",
  description:
    "Explore ride product families enabled for Riverside Metro. Review product capacity, positioning, accessibility and compare options for your trip.",
};

export default function LiveMarketProductsPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <ConfirmedMarketSection />
      <ProductFamiliesSection />
      <DetailsSpecSection />
      <MarketNoticeBanner />
      <WhereProductsLeadSection />
      <MarketStatusSection />
      <FinalCtaSection />
      <FaqSection />
    </main>
  );
}
