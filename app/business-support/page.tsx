import type { Metadata } from "next";
import {
  CommonHelp,
  Confirmation,
  HelpCategories,
  RecommendedStep,
  ReviewSubmit,
  SafetyAlert,
  StillNeedHelp,
  Support,
  SupportFAQ,
  SupportIntake,
  SupportLimits,
  WhoNeedsHelp,
} from "@/components/business-support";

export const metadata: Metadata = {
  title: "Business Support & Help | Zoiko Rides",
  description:
    "Get help with Zoiko Rides business services, accounts, bookings, and travel. Find business support information and guidance for managing your rides.",
};

export default function Page() {
  return (
    <main>
      <Support />
      <SafetyAlert />
      <HelpCategories />
      <WhoNeedsHelp />
      <RecommendedStep />
      <SupportIntake />
      <ReviewSubmit />
      <Confirmation />
      <CommonHelp />
      <SupportLimits />
      <SupportFAQ />
      <StillNeedHelp />
    </main>
  );
}