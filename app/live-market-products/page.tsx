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
  title: "Live Ride Products and Options | Zoiko Rides",
  description:
    "Explore Zoiko Rides live market products, including Standard, Comfort, XL, Premium, Accessible, and scheduled ride options available in your market.",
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
