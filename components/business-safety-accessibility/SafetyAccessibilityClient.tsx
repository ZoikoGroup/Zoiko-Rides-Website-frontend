"use client";

import SafetyAccessibilityHero from "./SafetyAccessibilityHero";
import SafetyAlertBanners from "./SafetyAlertBanners";
import AccessibilityTasksAccordion from "./AccessibilityTasksAccordion";
import NeedsMatchingSection from "./NeedsMatchingSection";
import BeforeAndDuringRideSection from "./BeforeAndDuringRideSection";
import WhereIssuesGoSection from "./WhereIssuesGoSection";
import WhosBookingSection from "./WhosBookingSection";
import SafetyAccessibilityFaqSection from "./SafetyAccessibilityFaqSection";
import AddAssistanceNeedsBanner from "./AddAssistanceNeedsBanner";

export default function SafetyAccessibilityClient() {
  const handleHeroFindClick = () => {
    const el = document.getElementById("tasks-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <SafetyAccessibilityHero onFindClick={handleHeroFindClick} />
      <SafetyAlertBanners />
      <AccessibilityTasksAccordion />
      <NeedsMatchingSection />
      <BeforeAndDuringRideSection />
      <WhereIssuesGoSection />
      <WhosBookingSection />
      <SafetyAccessibilityFaqSection />
      <AddAssistanceNeedsBanner />
    </>
  );
}
