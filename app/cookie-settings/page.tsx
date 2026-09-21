import { Metadata } from "next";
import {
  CookieSettingsHeroSection,
  CookieSettingsHowItWorksSection,
  CookieSettingsScopeSection,
  CookieSettingsManageablePurposesSection,
  CookieSettingsRequiredProcessingSection,
  CookieSettingsTechDetailsSection,
  CookieSettingsBulkActionsSection,
  CookieSettingsSaveResetSection,
  CookieSettingsReconsentSection,
  CookieSettingsFaqSection,
} from "@/components/cookie-settings";

export const metadata: Metadata = {
  title: "Cookie Settings | Zoiko Rides",
  description:
    "Review and manage your optional cookies and privacy preferences purpose by purpose on Zoiko Rides.",
};

export default function CookieSettingsPage() {
  return (
    <main className="min-h-screen bg-white">
      <CookieSettingsHeroSection />
      <CookieSettingsHowItWorksSection />
      <CookieSettingsScopeSection />
      <CookieSettingsManageablePurposesSection />
      <CookieSettingsRequiredProcessingSection />
      <CookieSettingsTechDetailsSection />
      <CookieSettingsBulkActionsSection />
      <CookieSettingsSaveResetSection />
      <CookieSettingsReconsentSection />
      <CookieSettingsFaqSection />
    </main>
  );
}
