import type { Metadata } from "next";
import {
  AboutHeroSection,
  ScopeSection,
  OriginSection,
  MissionSection,
  ProblemSection,
  OperatingFlowSection,
  FeatureGridSection,
  TrustStandardSection,
  WhoWeServeSection,
  BusinessModelSection,
  ProductsSection,
  CorporateInfoSection,
  AboutFaqSection,
  AboutFinalCtaSection,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About Zoiko Rides",
  description: "Building mobility people can count on.",
};

export default function AboutUsPage() {
  return (
    <>
      <AboutHeroSection />
      <ScopeSection />
      <OriginSection />
      <MissionSection />
      <ProblemSection />
      <OperatingFlowSection />
      <FeatureGridSection />
      <TrustStandardSection />
      <WhoWeServeSection />
      <BusinessModelSection />
      <ProductsSection />
      <CorporateInfoSection />
      <AboutFaqSection />
      <AboutFinalCtaSection />
    </>
  );
}
