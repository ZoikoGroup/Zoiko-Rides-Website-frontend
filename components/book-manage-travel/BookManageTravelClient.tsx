"use client";

import { useState } from "react";
import BookManageTravelHero from "./BookManageTravelHero";
import BrowseByJourneySection from "./BrowseByJourneySection";
import AccountActionsSection from "./AccountActionsSection";
import BrowseGuidesRoutesSection from "./BrowseGuidesRoutesSection";
import RideIssuesSection from "./RideIssuesSection";
import KeepGoingSection from "./KeepGoingSection";
import BookManageTravelFaqSection from "./BookManageTravelFaqSection";

export default function BookManageTravelClient() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleHeroFindClick = () => {
    const el = document.getElementById("browse-by-journey");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <BookManageTravelHero onFindClick={handleHeroFindClick} />
      <BrowseByJourneySection />
      <AccountActionsSection />
      <BrowseGuidesRoutesSection
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <RideIssuesSection />
      <KeepGoingSection />
      <BookManageTravelFaqSection />
    </>
  );
}
