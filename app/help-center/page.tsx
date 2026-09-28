import type { Metadata } from "next";
import {
  HelpCentreHero,
  SafetyBanner,
  // HelpCategories,
  // TripHelp,
  // HelpDirectory,
  // QuickHelp,
  // LostItemCta,
  // AccountHelp,
  // ReportIssueForm,
  // HelpCentreFaq,
  // StillStuckCta,
  FivePlacesToStart,
  SignedInBuffer,
  AnswerFirstArticle,
  HelpOrchestratesSection,
  WhatEachTopicCanDo,
  HelpAnswered,
} from "@/components/help-centre";

export const metadata: Metadata = {
  title: "Zoiko Rides Help Centre | Ride Support and Help",
  description:
    "Find answers and support in the Zoiko Rides Help Centre. Get help with rides, bookings, payments, accounts, safety, drivers, and common ride questions.",
};

export default function RideHelpPage() {
  return (
    <main>
      <HelpCentreHero />
      <SafetyBanner />
      {/* <HelpCategories />
      <TripHelp />
      <HelpDirectory />
      <QuickHelp />
      <LostItemCta />
      <AccountHelp />
      <ReportIssueForm />
      <HelpCentreFaq />
      <StillStuckCta /> */}
      <FivePlacesToStart />
      <SignedInBuffer />
      <AnswerFirstArticle />
      <HelpOrchestratesSection />
      <WhatEachTopicCanDo />
      <HelpAnswered />
      <div className="h-[10px] w-full bg-white" />
    </main>
  );
}
