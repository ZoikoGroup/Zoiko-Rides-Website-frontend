import { Metadata } from "next";
import {
  TermsHeroSection,
  TermsOverviewSection,
  TermsApplicabilitySection,
  TermsAccountsConsentSection,
  TermsRideBookingSection,
  TermsPaymentReceiptsSection,
  TermsCancellationRemediesSection,
  TermsSafetyConductSection,
  TermsPrivacyCookiesDataSection,
  TermsIpLiabilitySection,
  TermsChangesVersionHistorySection,
  TermsFaqSection,
} from "@/components/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions | Zoiko Rides",
  description:
    "Read the current, source-approved terms and conditions that apply to Zoiko Rides services, accounts, bookings, payments, and legal policies.",
};

export default function TermsAliasPage() {
  return (
    <main>
      <TermsHeroSection />
      <TermsOverviewSection />
      <TermsApplicabilitySection />
      <TermsAccountsConsentSection />
      <TermsRideBookingSection />
      <TermsPaymentReceiptsSection />
      <TermsCancellationRemediesSection />
      <TermsSafetyConductSection />
      <TermsPrivacyCookiesDataSection />
      <TermsIpLiabilitySection />
      <TermsChangesVersionHistorySection />
      <TermsFaqSection />
    </main>
  );
}
