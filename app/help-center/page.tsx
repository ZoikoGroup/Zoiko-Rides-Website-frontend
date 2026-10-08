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
  title: "Zoiko Rides Help Centre | Ride Support and Help",
  description:
    "Find answers and support in the Zoiko Rides Help Centre. Get help with rides, bookings, payments, accounts, safety, drivers, and common ride questions.",
};

export default function RideHelpPage() {
  return (
    <main className="scroll-smooth">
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
