import DriverAppHero from "@/components/zoikoRider_DriverResource_driver_app/DriverAppHero";
import WhatIsDriverApp from "@/components/zoikoRider_DriverResource_driver_app/WhatIsDriverApp";
import GetReadyOnline from "@/components/zoikoRider_DriverResource_driver_app/GetReadyOnline";
import ControlAvailability from "@/components/zoikoRider_DriverResource_driver_app/ControlAvailability";
import HowDriverAppWorks from "@/components/zoikoRider_DriverResource_driver_app/HowDriverAppWorks";
import EarningsPayoutStatus from "@/components/zoikoRider_DriverResource_driver_app/EarningsPayoutStatus";
import SafetyAccountProtections from "@/components/zoikoRider_DriverResource_driver_app/SafetyAccountProtections";
import GetDriverApp from "@/components/zoikoRider_DriverResource_driver_app/GetDriverApp";
import DriverAppFAQ from "@/components/zoikoRider_DriverResource_driver_app/DriverAppFAQ";
import NextStepCTA from "@/components/zoikoRider_DriverResource_driver_app/NextStepCTA";

export const metadata = {
  title: 'Driver App | Zoiko Rides',
  description: 'Explore the Zoiko Driver app to move through life on your terms.',
};

export default function DriverAppPage() {
  return (
    <main className="min-h-screen">
      <DriverAppHero />
      <WhatIsDriverApp />
      <GetReadyOnline />
      <ControlAvailability />
      <HowDriverAppWorks />
      <EarningsPayoutStatus />
      <SafetyAccountProtections />
      <GetDriverApp />
      <DriverAppFAQ />
      <NextStepCTA />
    </main>
  );
}
