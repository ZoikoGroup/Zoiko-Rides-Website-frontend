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
  title: "Cookies Policy & Technologies | Zoiko Rides",
  description:
    "Understand cookies and similar technologies used across Zoiko Rides websites and apps, why we use them, and how to manage your choices.",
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
