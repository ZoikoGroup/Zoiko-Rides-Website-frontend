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
  title: "Ride Payments and Pricing Guide | Zoiko Rides",
  description:
    "Learn about Zoiko Rides payment methods, ride charges, refunds, receipts, pending payments, failed transactions, and solutions to common payment problems.",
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
