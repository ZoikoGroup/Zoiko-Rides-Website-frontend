import type { Metadata } from "next";
import {
  FleetApplicationHeroSection,
  WhatToHaveReadySection,
  FleetApplicationWizardSection,
  WhatHappensToApplicationSection,
  FleetApplicationFaqSection,
  FleetApplicationFinalCtaSection,
} from "@/components/fleet-start-application";

export const metadata: Metadata = {
  title: "Start Fleet Partnership Application | Zoiko Rides",
  description:
    "Apply to join the Zoiko Rides network as a fleet operator or transport partner in the San Francisco Bay Area. Complete our interactive qualification questionnaire.",
};

export default function FleetStartApplicationPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <FleetApplicationHeroSection />
      <WhatToHaveReadySection />
      <FleetApplicationWizardSection />
      <WhatHappensToApplicationSection />
      <FleetApplicationFaqSection />
      <FleetApplicationFinalCtaSection />
    </div>
  );
}
