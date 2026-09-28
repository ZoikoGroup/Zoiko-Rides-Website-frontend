import { Metadata } from "next";
import {
  CookiesHeroSection,
  CookiesOverviewSection,
  CookiesApplicabilitySection,
  CookiesPurposeCategorySection,
  CookiesTechnologyRegistrySection,
  CookiesTechnologyDetailSection,
  CookiesManageChoicesSection,
  CookiesDurationStorageSection,
  CookiesAnalyticsAdvertisingSection,
  CookiesChangesHistorySection,
  CookiesFaqSection,
} from "@/components/cookies";

export const metadata: Metadata = {
  title: "Cookie Policy and Data Tracking Information | Zoiko Rides",
  description:
  "Learn how Zoiko Rides uses cookies to improve website functionality, analyze traffic, personalize experiences, support performance, and manage preferences.",
};

export default function CookiesAliasPage() {
  return (
    <main>
      <CookiesHeroSection />
      <CookiesOverviewSection />
      <CookiesApplicabilitySection />
      <CookiesPurposeCategorySection />
      <CookiesTechnologyRegistrySection />
      <CookiesTechnologyDetailSection />
      <CookiesManageChoicesSection />
      <CookiesDurationStorageSection />
      <CookiesAnalyticsAdvertisingSection />
      <CookiesChangesHistorySection />
      <CookiesFaqSection />
    </main>
  );
}
