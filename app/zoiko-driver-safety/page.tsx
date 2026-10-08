import type { Metadata } from "next";
import {
  SafetyHelpSection,
  RouteDecisionTable,
  SafetyJourneyTimeline,
  SafetyDestinationsGrid,
  ReadinessSection,
  ActiveTripSafety,
  EmergencyFlow,
  ReportSafetyIncident,
  AfterReporting,
  EvidencePrivacySection,
  ClaimsRestrictionsSection,
  AccessibilitySection,
  SafetyFAQ,
  WhereElseToGo,
} from "@/components/zoiko-driver-safety";

export const metadata: Metadata = {
  title: "Driver Safety & Emergency Resources | Zoiko Rides",
  description:
    "Safety features, emergency SOS protocols, non-emergency reporting, and support resources for Zoiko Rides drivers.",
};

export default function DriverSafetyPage() {
  return (
    <main className="w-full scroll-smooth">
      <SafetyHelpSection />
      <RouteDecisionTable />
      <SafetyJourneyTimeline />
      <SafetyDestinationsGrid />
      <ReadinessSection />
      <ActiveTripSafety />
      <EmergencyFlow />
      <ReportSafetyIncident />
      <AfterReporting />
      <EvidencePrivacySection />
      <ClaimsRestrictionsSection />
      <AccessibilitySection />
      <SafetyFAQ />
      <WhereElseToGo />
    </main>
  );
}
