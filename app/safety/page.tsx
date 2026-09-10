import type { Metadata } from "next";
import {
  SafetyHeroSection,
  BeforeAfterTripSection,
  TrustBuiltInSection,
  GetHelpSection,
  HowWeVerifyDriversSection,
  DriverSafetyMattersSection,
  BusinessSafetySection,
  IfSomethingGoesWrongSection,
  PrivacyLocationDataSection,
  SafetyFaqSection,
} from "@/components/safety";

export const metadata: Metadata = {
  title: "Safety & Trust | Zoiko Rides",
  description:
    "Your safety is our priority on every ride. Learn about our driver verification, live ride monitoring, and 24/7 safety support.",
};

export default function SafetyPage() {
  return (
    <div className="font-sans">
      <SafetyHeroSection />
      <BeforeAfterTripSection />
      <TrustBuiltInSection />
      <GetHelpSection />
      <HowWeVerifyDriversSection />
      <DriverSafetyMattersSection />
      <BusinessSafetySection />
      <IfSomethingGoesWrongSection />
      <PrivacyLocationDataSection />
      <SafetyFaqSection />
    </div>
  );
}
