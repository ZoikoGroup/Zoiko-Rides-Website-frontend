"use client";

import PeopleDelegatesHero from "./PeopleDelegatesHero";
import WhatAreYouTryingToDoSection from "./WhatAreYouTryingToDoSection";
import FourKindsOfPeopleSection from "./FourKindsOfPeopleSection";
import DelegationRelationshipSection from "./DelegationRelationshipSection";
import JoiningToLeavingSection from "./JoiningToLeavingSection";
import ReadyToMakeChangeSection from "./ReadyToMakeChangeSection";
import AccessPrinciplesSection from "./AccessPrinciplesSection";
import OtherBusinessResourcesSection from "./OtherBusinessResourcesSection";
import PeopleDelegatesFaqSection from "./PeopleDelegatesFaqSection";

export default function PeopleDelegatesClient() {
  const handleHeroFindClick = () => {
    const el = document.getElementById("what-are-you-trying-to-do");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <PeopleDelegatesHero onFindClick={handleHeroFindClick} />
      <WhatAreYouTryingToDoSection />
      <FourKindsOfPeopleSection />
      <DelegationRelationshipSection />
      <JoiningToLeavingSection />
      <ReadyToMakeChangeSection />
      <AccessPrinciplesSection />
      <OtherBusinessResourcesSection />
      <PeopleDelegatesFaqSection />
    </>
  );
}
