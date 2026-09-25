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
  title: "Business Employee Travel Services | Zoiko Rides",
  description:
    "Manage employee travel with Zoiko Rides, offering business rides, policy controls, booking options, and support for team transportation needs today.",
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
