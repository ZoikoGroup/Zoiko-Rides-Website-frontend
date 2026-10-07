import type { Metadata } from "next";
import { PeopleDelegatesClient } from "@/components/business-people-delegates";

export const metadata: Metadata = {
  title: "People & Delegates | Zoiko Rides Business",
  description:
    "Manage travelers, roles and delegated booking permissions. Understand traveler, delegate, and administrator roles, governance, and audit trails.",
};

export default function BusinessPeopleDelegatesPage() {
  return (
    <main className="w-full">
      <PeopleDelegatesClient />
    </main>
  );
}
