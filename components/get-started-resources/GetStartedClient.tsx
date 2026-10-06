"use client";

import { useState } from "react";
import GetStartedHero from "./GetStartedHero";
import FiveStepsSection from "./FiveStepsSection";
import StartWithTheseSection from "./StartWithTheseSection";
import FindResourceSection from "./FindResourceSection";
import ReadyToSetupSection from "./ReadyToSetupSection";
import RelatedTasksSection from "./RelatedTasksSection";
import GetStartedFAQ from "./GetStartedFAQ";

export default function GetStartedClient() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleHeroSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <>
      <GetStartedHero onSearch={handleHeroSearch} />
      <FiveStepsSection />
      <StartWithTheseSection />
      <FindResourceSection
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <ReadyToSetupSection />
      <RelatedTasksSection />
      <GetStartedFAQ />
    </>
  );
}
