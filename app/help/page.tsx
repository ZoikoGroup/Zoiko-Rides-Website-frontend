import {
  HelpCentreHero,
  SafetyBanner,
  FivePlacesToStart,
  SignedInBuffer,
  AnswerFirstArticle,
  HelpOrchestratesSection,
  WhatEachTopicCanDo,
  HelpAnswered,
} from "@/components/help";

export default function HelpPage() {
  return (
    <main>
      <HelpCentreHero />
      <SafetyBanner />
      <FivePlacesToStart />
      <SignedInBuffer />
      <AnswerFirstArticle />
      <HelpOrchestratesSection />
      <WhatEachTopicCanDo />
      <HelpAnswered />
    </main>
  );
}
