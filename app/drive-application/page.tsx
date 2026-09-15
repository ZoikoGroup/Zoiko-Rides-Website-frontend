import type { Metadata } from "next";
import {
  DriveApplicationHero,
  BeforeYouApplySection,
  YourApplicationProgressSection,
  ApplicationStatusCardsSection,
  PrivacyAndSecuritySection,
  DriveApplicationFaqSection,
} from "@/components/drive-application";

export const metadata: Metadata = {
  title: "Apply to Drive | Zoiko Rides",
  description:
    "Start or track your driver application with Zoiko Rides. Clear 4-phase onboarding, verification requirements, live application progress, and data protection.",
};

export default function DriveApplicationPage() {
  return (
    <div className="font-sans">
      <DriveApplicationHero />
      <BeforeYouApplySection />
      <YourApplicationProgressSection />
      <ApplicationStatusCardsSection />
      <PrivacyAndSecuritySection />
      <DriveApplicationFaqSection />
    </div>
  );
}
