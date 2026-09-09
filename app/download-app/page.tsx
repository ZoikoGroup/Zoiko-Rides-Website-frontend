import {
  ChooseYourPlatform,
  Compatibility,
  ContinueOnPhone,
  DownloadApp,
  DownloadFAQ,
  NeedAHand,
  OnAComputer,
  PrivacySecurity,
  WebToApp,
  WhyContinueInApp,
} from "@/components/download-app";

export default function DownloadAppPage() {
  return (
    <main>
      <DownloadApp />
      <ChooseYourPlatform />
      <OnAComputer />
      <WhyContinueInApp />
      <WebToApp />
      <Compatibility />
      <PrivacySecurity />
      <NeedAHand />
      <DownloadFAQ />
      <ContinueOnPhone />
    </main>
  );
}