import type { Metadata } from "next";
import { FleetContactClient } from "@/components/fleet-contact-partnership";

export const metadata: Metadata = {
  title: "Contact Partnerships | Zoiko Rides Fleet & Transport Partners",
  description:
    "Tell us about your organization, where you operate and what you want to discuss. We’ll route your fleet enquiry to the appropriate partnership team.",
};

export default function FleetContactPartnershipPage() {
  return (
    <main className="w-full">
      <FleetContactClient />
    </main>
  );
}
