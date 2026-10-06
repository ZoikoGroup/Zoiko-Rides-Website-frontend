"use client";

import CostBillingReportingHero from "./CostBillingReportingHero";
import UnderstandOrResolveSection from "./UnderstandOrResolveSection";
import FinancialRecordsSection from "./FinancialRecordsSection";
import FinanceToolsSection from "./FinanceToolsSection";
import FindRightPlaceSection from "./FindRightPlaceSection";
import ResourceLabelsSection from "./ResourceLabelsSection";
import CostBillingFaqSection from "./CostBillingFaqSection";

export default function CostBillingReportingClient() {
  const handleHeroFindClick = () => {
    const el = document.getElementById("understand-resolve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <CostBillingReportingHero onFindClick={handleHeroFindClick} />
      <UnderstandOrResolveSection />
      <FinancialRecordsSection />
      <FinanceToolsSection />
      <FindRightPlaceSection />
      <ResourceLabelsSection />
      <CostBillingFaqSection />
    </>
  );
}
