import type { Metadata } from "next";
import {
  HeroSection,
  CurrentnessLegalStatusSection,
  BrandIdentifiersTrademarksSection,
  ThirdPartyNoticesSection,
  CopyrightContentRightsSection,
  SoftwareApisOpenSourceSection,
  MapsFontsMediaAttributionSection,
  BrandAssetsMediaUsageSection,
  PermissionRequestSection,
  ReportIpConcernSection,
  ChangeHistorySection,
  FaqSection,
  RelatedLegalPagesSection,
} from "@/components/zoiko-intellectual-property";

export const metadata: Metadata = {
  title: "Intellectual Property & Brand Guidelines | Zoiko Rides",
  description:
    "Comprehensive guidelines for using Zoiko Rides brand assets, legal notices, and intellectual property information.",
};

export default function ZoikoIntellectualPropertyPage() {
  return (
    <main className="w-full overflow-hidden">
      <HeroSection />
      <CurrentnessLegalStatusSection />
      <BrandIdentifiersTrademarksSection />
      <ThirdPartyNoticesSection />
      <CopyrightContentRightsSection />
      <SoftwareApisOpenSourceSection />
      <MapsFontsMediaAttributionSection />
      <BrandAssetsMediaUsageSection />
      <PermissionRequestSection />
      <ReportIpConcernSection />
      <ChangeHistorySection />
      <FaqSection />
      <RelatedLegalPagesSection />
    </main>
  );
}
