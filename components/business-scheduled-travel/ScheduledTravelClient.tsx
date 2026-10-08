"use client";

import ScheduledTravelHero from "./ScheduledTravelHero";
import ScheduledTasksSection from "./ScheduledTasksSection";
import WhatToHaveReadySection from "./WhatToHaveReadySection";
import LifecycleStageFlowSection from "./LifecycleStageFlowSection";
import OneRideVsSeriesSection from "./OneRideVsSeriesSection";
import ProblemsExceptionsSection from "./ProblemsExceptionsSection";
import ScheduledRideRulesSection from "./ScheduledRideRulesSection";
import ScheduledTravelFaqSection from "./ScheduledTravelFaqSection";
import ReadyToScheduleBanner from "./ReadyToScheduleBanner";

export default function ScheduledTravelClient() {
  const handleHeroFindClick = () => {
    const el = document.getElementById("tasks-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <ScheduledTravelHero onFindClick={handleHeroFindClick} />
      <ScheduledTasksSection />
      <WhatToHaveReadySection />
      <LifecycleStageFlowSection />
      <OneRideVsSeriesSection />
      <ProblemsExceptionsSection />
      <ScheduledRideRulesSection />
      <ScheduledTravelFaqSection />
      <ReadyToScheduleBanner />
    </>
  );
}
