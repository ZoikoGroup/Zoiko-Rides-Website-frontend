"use client";

import PoliciesApprovalsHero from "./PoliciesApprovalsHero";
import PolicyTasksSection from "./PolicyTasksSection";
import SixQuestionsSection from "./SixQuestionsSection";
import PolicyVersionsSection from "./PolicyVersionsSection";
import PolicyExceptionsSection from "./PolicyExceptionsSection";
import BookingLifecycleFlowSection from "./BookingLifecycleFlowSection";
import PoliciesFaqSection from "./PoliciesFaqSection";
import ManagePoliciesBanner from "./ManagePoliciesBanner";

export default function PoliciesApprovalsClient() {
  const handleFindClick = () => {
    const el = document.getElementById("tasks-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <PoliciesApprovalsHero onFindClick={handleFindClick} />
      <PolicyTasksSection />
      <SixQuestionsSection />
      <PolicyVersionsSection />
      <PolicyExceptionsSection />
      <BookingLifecycleFlowSection />
      <PoliciesFaqSection />
      <ManagePoliciesBanner />
      
    </>
  );
}
