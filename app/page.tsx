import type { Metadata } from "next";
import {
  HeroSection,
  HowItWorksBanner,
  RideOptionsSection,
  SafetySection,
  HowItWorksSection,
  PlanAheadSection,
  OrbitBannerSection,
  DriveSection,
  BusinessSection,
  AvailabilitySection,
  AppDownloadSection,
  FinalCtaSection,
  FaqSection,
} from "@/components/home";

export const metadata: Metadata = {
  title: "Ride-Hailing, Scheduled & Airport Rides | Zoiko Rides",
  description:
    "Check Zoiko Rides availability for on-demand, scheduled, and airport rides in your city. View ride options and apply to drive.",
};

export default function Home() {
  return (
    <div className="font-sans [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h4]:font-heading [&_h5]:font-heading [&_h6]:font-heading">
      <HeroSection />
      <HowItWorksBanner />
      <RideOptionsSection />
      <SafetySection />
      <HowItWorksSection />
      <PlanAheadSection />
      <OrbitBannerSection />
      <DriveSection />
      <BusinessSection />
      <AvailabilitySection />
      <AppDownloadSection />
      <FinalCtaSection />
      <FaqSection />
    </div>
  );
}
