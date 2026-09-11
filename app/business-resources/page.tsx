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