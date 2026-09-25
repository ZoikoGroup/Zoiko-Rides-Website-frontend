import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Driver Requirements & Eligibility | Zoiko Rides",
  description:
    "Check Zoiko Rides driver requirements before applying. Review driver eligibility, licence, identity, vehicle, compliance and market-specific requirements.",
};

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