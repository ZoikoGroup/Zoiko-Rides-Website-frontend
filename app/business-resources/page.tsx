import type { Metadata } from "next";
import React from "react";

import {
  Resources,
  DocIndex,
  TaskGuide,
  SearchGuide,
  Featured,
  ResourceStates,
  AdoptionFlow,
  AdminFinance,
  SafetyHub,
  PublicationStates,
  BusinessFAQ,
} from "@/components/business-resources";

export const metadata: Metadata = {
  title: "Business Resources & Guides | Zoiko Rides",
  description:
    "Explore Zoiko Rides Business resources, guides, and documentation for account setup, travel management, bookings, policies, reporting, safety & more.",
};

export default function Page() {
  return (
    <main>
      <Resources />
      <DocIndex />
      <TaskGuide />
      <SearchGuide />
      <Featured />
      <ResourceStates />
      <AdoptionFlow />
      <AdminFinance />
      <SafetyHub />
      <PublicationStates />
      <BusinessFAQ />
    </main>
  );
}