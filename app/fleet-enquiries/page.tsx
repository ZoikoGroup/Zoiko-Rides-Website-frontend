import type { Metadata } from "next";
import {
  EnquiryHeroSection,
  ChoosePartnershipPathSection,
  WhatZoikoNeedsSection,
  EnquiryRequirementsPreviewSection,
  EnquiryFaqSection,
  EnquiryFinalCtaSection,
} from "@/components/fleet-enquiries";

export const metadata: Metadata = {
  title: "Partnership Enquiry | Zoiko Rides",
  description:
    "Start your partnership enquiry with Zoiko Rides. Tell us about your operation and we'll review your fit and guide you to the right path.",
};

export default function FleetEnquiriesPage() {
  return (
    <div className="font-sans">
      <EnquiryHeroSection />
      <ChoosePartnershipPathSection />
      <WhatZoikoNeedsSection />
      <EnquiryRequirementsPreviewSection />
      <EnquiryFaqSection />
      <EnquiryFinalCtaSection />
    </div>
  );
}
