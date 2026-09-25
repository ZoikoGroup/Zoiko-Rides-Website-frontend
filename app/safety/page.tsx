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
  title: "Safety Features and Support for Every Ride | Zoiko Rides",
  description:
    "Discover how Zoiko Rides builds lasting trust with driver verification, identity checks, live ride monitoring, and 24/7 safety support throughout every ride.",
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
