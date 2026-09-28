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
  title: "Terms of Service & Conditions | Zoiko Rides",
  description:
    "Read the current Zoiko Rides Terms of Service covering bookings, payments, cancellations, accounts, service availability, safety and rider responsibilities.",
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
