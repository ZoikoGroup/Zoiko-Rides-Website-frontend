import type { Metadata } from "next";
import {
  NotifyMeHeroSection,
  NotifyMeFormSection,
  NotifyMeEmailChangesSection,
  NotifyMeThreeStepsSection,
  NotifyMeNoQueueSection,
  NotifyMePreferencesSection,
  NotifyMeTryTheseSection,
  NotifyMeFaqSection
} from "@/components/fleets-notify-me";

export const metadata: Metadata = {
  title: "Notify Me | Zoiko Rides",
  description: "Sign up to be notified when Zoiko Rides opens applications in your market.",
};

export default function FleetsNotifyMePage() {
  return (
    <div className="w-full bg-white flex flex-col items-center">
      <NotifyMeHeroSection />
      <NotifyMeFormSection />
      <NotifyMeEmailChangesSection />
      <NotifyMeThreeStepsSection />
      <NotifyMeNoQueueSection />
      <NotifyMePreferencesSection />
      <NotifyMeTryTheseSection />
      <NotifyMeFaqSection />
    </div>
  );
}
