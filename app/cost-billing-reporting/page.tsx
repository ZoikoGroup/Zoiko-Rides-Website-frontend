import type { Metadata } from "next";
import { CostBillingReportingClient } from "@/components/cost-billing-reporting";

export const metadata: Metadata = {
  title: "Costs, Billing & Reporting | Zoiko Rides Business",
  description:
    "Understand cost allocation, statements and travel reporting basics. View finance records, statements, reconciliation workflows, and resolution guides.",
};

export default function CostBillingReportingPage() {
  return (
    <main className="w-full">
      <CostBillingReportingClient />
    </main>
  );
}
