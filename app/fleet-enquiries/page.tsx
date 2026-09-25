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
  title: "Fleet Partner Enquiries and Support | Zoiko Rides",
  description:
    "Partner with Zoiko Rides as a fleet operator or transport partner. Submit a fleet enquiry to explore partnership, integration, and mobility opportunities.",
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
