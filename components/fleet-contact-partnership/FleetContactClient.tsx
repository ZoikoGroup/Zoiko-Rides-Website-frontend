"use client";

import FleetContactHero from "./FleetContactHero";
import ContactOrApplySection from "./ContactOrApplySection";
import ContactRequestFormSection from "./ContactRequestFormSection";
import WhatHappensToEnquirySection from "./WhatHappensToEnquirySection";
import DataUsageSection from "./DataUsageSection";
import FleetContactFaqSection from "./FleetContactFaqSection";
import OtherWaysToGetStartedSection from "./OtherWaysToGetStartedSection";

export default function FleetContactClient() {
  const handleHeroStartClick = () => {
    const el = document.getElementById("start-contact-request");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <FleetContactHero onStartClick={handleHeroStartClick} />
      <ContactOrApplySection />
      <ContactRequestFormSection />
      <WhatHappensToEnquirySection />
      <DataUsageSection />
      <FleetContactFaqSection />
      <OtherWaysToGetStartedSection />
    </>
  );
}
