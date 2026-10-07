import SafetyAccessibilityClient from "@/components/business-safety-accessibility/SafetyAccessibilityClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safety & Accessibility | Zoiko Rides Business",
  description:
    "Prepare accessibility and assistance needs, understand safety guidance, and find the right help for business travel with Zoiko Rides.",
};

export default function BusinessSafetyAccessibilityPage() {
  return (
    <main className="w-full">
      <SafetyAccessibilityClient />
    </main>
  );
}
