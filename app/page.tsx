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
