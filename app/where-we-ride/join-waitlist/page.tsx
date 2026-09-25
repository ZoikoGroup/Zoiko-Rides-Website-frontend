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
  title: "Join the Ride Waitlist and Get Updates | Zoiko Rides",
  description:
    "Join the Zoiko Rides waitlist and stay informed about ride availability, upcoming service launches, and updates when rides become available in your area.",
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
