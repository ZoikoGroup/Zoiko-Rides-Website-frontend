import {
  AccessBar,
  Accessibility,
  DedicatedFlow,
  Fallback,
  Help,
  Outcome,
  Privacy,
  RideCheck,
  RideSelect,
  RiderSupport,
  SafetyAlert,
} from "@/components/rider-support";

export default function Page() {
  return (
    <main>
      <RiderSupport />
      <SafetyAlert />
      <Help />
      <RideCheck />
      <RideSelect />
      <DedicatedFlow />
      <Accessibility />
      <Outcome />
      <Fallback />
      <Privacy />
      <AccessBar />
    </main>
  );
}