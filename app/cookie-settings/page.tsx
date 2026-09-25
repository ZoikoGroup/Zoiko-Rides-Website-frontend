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
  title: "Manage Cookie Settings and Preferences | Zoiko Rides",
  description:
    "Manage cookie preferences on Zoiko Rides, control consent settings, choose which cookies to allow, and update your choices whenever you need.",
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
