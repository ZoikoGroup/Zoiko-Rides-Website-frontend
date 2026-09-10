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
    <div className="font-sans [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h4]:font-heading [&_h5]:font-heading [&_h6]:font-heading">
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
    </div>
  );
}
