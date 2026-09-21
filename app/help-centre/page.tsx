import type { Metadata } from "next";
import {
  HelpCentreHero,
  SafetyBanner,
  HelpCategories,
  TripHelp,
  HelpDirectory,
  QuickHelp,
  LostItemCta,
  AccountHelp,
  ReportIssueForm,
  HelpCentreFaq,
  StillStuckCta,
} from "@/components/help-centre";

export const metadata: Metadata = {
  title: "Help Centre | Zoiko Rides",
  description:
    "Find answers about rides, payments, lost items, accounts, accessibility and more.",
};

export default function RideHelpPage() {
  return (
    <main>
      <HelpCentreHero />
      <SafetyBanner />
      <HelpCategories />
      <TripHelp />
      <HelpDirectory />
      <QuickHelp />
      <LostItemCta />
      <AccountHelp />
      <ReportIssueForm />
      <HelpCentreFaq />
      <StillStuckCta />
      <div className="h-[10px] w-full bg-white" />
    </main>
  );
}
