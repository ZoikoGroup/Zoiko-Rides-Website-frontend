import type { Metadata } from "next";
import {
  PaymentsHero,
  IssueCards,
  PaymentMethods,
  ChargeBreakdown,
  PendingPayments,
  RefundsFailedPayments,
  UnknownCharges,
  ReceiptsInvoices,
  BusinessPayments,
  PaymentsFaq,
  StillNeedHelpForm,
  StillStuckCta,
} from "@/components/payments";

export const metadata: Metadata = {
  title: "Payments & Pricing | Zoiko Rides",
  description:
    "Payment methods, ride charges, refunds, receipts and payment problems — all in one place.",
};

export default function PaymentsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PaymentsHero />
      <IssueCards />
      <PaymentMethods />
      <ChargeBreakdown />
      <PendingPayments />
      <RefundsFailedPayments />
      <UnknownCharges />
      <ReceiptsInvoices />
      <BusinessPayments />
      <PaymentsFaq />
      <StillNeedHelpForm />
      <StillStuckCta />
    </div>
  );
}
