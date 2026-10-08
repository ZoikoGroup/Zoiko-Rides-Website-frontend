import type { Metadata } from "next";
import { PoliciesApprovalsClient } from "@/components/policies-approvals";

export const metadata: Metadata = {
  title: "Policies & Approvals | Zoiko Rides Business",
  description:
    "Define travel policies and approval steps for your organization. Learn about policy rules, approval configurations, exception handling, and booking governance.",
};

export default function BusinessPoliciesApprovalsPage() {
  return (
    <main className="w-full">
      <PoliciesApprovalsClient />
    </main>
  );
}
