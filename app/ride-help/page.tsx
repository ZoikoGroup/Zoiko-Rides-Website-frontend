import {
  ExampleArticle,
  GoodToKnow,
  Help,
  Questions,
  ReportIssue,
  SafetyAlert,
  StillNeedHelp,
  Topics,
  TripHelp,
} from "@/components/ride-help";

export default function Page() {
  return (
    <main>
      <Help />
      <SafetyAlert />
      <Topics />
      <TripHelp />
      <ExampleArticle />
      <ReportIssue />
      <GoodToKnow />
      <Questions />
      <StillNeedHelp />
    </main>
  );
}