import {
  SupportHero,
  WhatDoYouNeedHelpWith,
  SupportScopeSection,
  HowSupportWorks,
  FrequentlyAskedQuestions,
  ReadyToGetHelp,
} from "@/components/driver-resource-support";

export default function DriverSupportPage() {
  return (
    <main>
      <SupportHero />
      <WhatDoYouNeedHelpWith />
      <SupportScopeSection />
      <HowSupportWorks />
      <FrequentlyAskedQuestions />
      <ReadyToGetHelp />
    </main>
  );
}
