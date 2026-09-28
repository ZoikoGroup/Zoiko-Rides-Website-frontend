import {
  SupportHero,
  WhatDoYouNeedHelpWith,
  SupportScopeSection,
  HowSupportWorks,
  FrequentlyAskedQuestions,
  ReadyToGetHelp,
} from "@/components/driver-support";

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
