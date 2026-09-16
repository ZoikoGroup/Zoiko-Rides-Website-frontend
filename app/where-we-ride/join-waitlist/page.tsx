import type { Metadata } from "next";
import {
  JoinWaitlistHero,
  WhatJoiningMeans,
  JoinWaitlistForm,
  WhatHappensNext,
  WaitlistFaqSection,
  ExploreDestinations,
} from "@/components/where-we-ride-join-waitlist";

export const metadata: Metadata = {
  title: "Join Waitlist | Zoiko Rides",
  description:
    "Tell us the area you are interested in and how we may contact you about relevant Zoiko Rides availability.",
};

export default function JoinWaitlistPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <JoinWaitlistHero />
      <WhatJoiningMeans />
      <JoinWaitlistForm />
      <WhatHappensNext />
      <WaitlistFaqSection />
      <ExploreDestinations />
    </div>
  );
}
