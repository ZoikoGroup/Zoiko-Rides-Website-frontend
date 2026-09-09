import {
  ContinueApp,
  DriverRequirements,
  DriverType,
  Eligibility,
  FAQ,
  GetReady,
  LicenceCompliance,
  MarketChecks,
  ReadyDrive,
  ReqGlance,
  SafetyTrust,
  VehicleReq,
} from "@/components/driver-requirements";

export default function DriverRequirementsPage() {
  return (
    <main className="w-full overflow-hidden">
      <DriverRequirements />

      <ReqGlance />

      <LicenceCompliance />

      <VehicleReq />

      <MarketChecks />

      <Eligibility />

      <GetReady />

      <DriverType />

      <SafetyTrust />

      <ContinueApp />

      <FAQ />

      <ReadyDrive />
    </main>
  );
}