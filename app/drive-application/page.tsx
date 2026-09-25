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
  title: "Driver Application Process | Zoiko Rides",
  description:
    "Start or continue your Zoiko Rides driver application. Review requirements, complete verification, submit documents and track your application status.",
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
