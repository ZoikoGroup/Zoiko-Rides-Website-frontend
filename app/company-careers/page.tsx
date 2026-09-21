import type { Metadata } from "next";
import {
  HeroSection,
  WhyWorkHereSection,
  RecruitmentProcessSection,
  OpenRolesSection,
  PrivacyNoticeSection,
  AccessibilitySection,
  FaqSection,
  RelatedDestinationsSection,
} from "@/components/company-careers";

export const metadata: Metadata = {
  title: "Careers | Zoiko Rides",
  description:
    "Explore current, source-approved opportunities to work on the technology and operations behind Zoiko Rides.",
};

export default function CompanyCareersPage() {
  return (
    <main className="w-full overflow-hidden">
      <HeroSection />
      <WhyWorkHereSection />
      <RecruitmentProcessSection />
      <OpenRolesSection />
      <PrivacyNoticeSection />
      <AccessibilitySection />
      <FaqSection />
      <RelatedDestinationsSection />
    </main>
  );
}
