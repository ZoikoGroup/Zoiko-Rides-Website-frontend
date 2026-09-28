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

export default function DriverSafetyPage() {
  return (
    <main>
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
