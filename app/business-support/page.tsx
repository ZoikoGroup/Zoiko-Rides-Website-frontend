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