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
  title: "Careers at Zoiko Rides | Join Our Growing Team",
  description:
    "Explore career opportunities at Zoiko Rides. Discover open roles, join a growing team, and build your career while helping shape the future of mobility.",
};

export default function CompanyCareersPage() {
  return (
    <main className="w-full overflow-hidden scroll-smooth">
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
