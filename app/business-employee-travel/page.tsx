import type { Metadata } from "next";
import {
  EmployeeTravelHeroSection,
  WhoThisIsForSection,
  EmployeeTravelJourneySection,
  WhoCanInitiateTravelSection,
  PolicyAuthorizationDelegationSection,
  WhatOwnsTransportationPromiseSection,
  ScheduledTransportTripVisibilitySection,
  CostAttributionAccessibilitySafetySection,
  WhyThisIsDifferentSection,
  EmployeeTravelFaqSection,
  EmployeeTravelFinalCtaSection,
} from "@/components/business-employee-travel";

export const metadata: Metadata = {
  title: "Employee Travel | Zoiko Rides for Business",
  description:
    "Make work travel easier for employees and the organization. Governed policy, traveler roles, cost attribution, and evidence-first journey records.",
};

export default function BusinessEmployeeTravelPage() {
  return (
    <main className="w-full overflow-hidden">
      <EmployeeTravelHeroSection />
      <WhoThisIsForSection />
      <EmployeeTravelJourneySection />
      <WhoCanInitiateTravelSection />
      <PolicyAuthorizationDelegationSection />
      <WhatOwnsTransportationPromiseSection />
      <ScheduledTransportTripVisibilitySection />
      <CostAttributionAccessibilitySafetySection />
      <WhyThisIsDifferentSection />
      <EmployeeTravelFaqSection />
      <EmployeeTravelFinalCtaSection />
    </main>
  );
}
