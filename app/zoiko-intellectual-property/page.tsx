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
  title: "Intellectual Property Rights and Policy | Zoiko Rides",
  description:
    "Learn about Zoiko Rides intellectual property rights, including trademarks, branding, content ownership, permitted use, protections, and legal guidelines.",
};

export default function ZoikoIntellectualPropertyPage() {
  return (
    <main className="w-full overflow-hidden scroll-smooth">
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
