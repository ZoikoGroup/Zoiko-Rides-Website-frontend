import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Download Zoiko Rides App | Book Rides Easily",
  description:
    "Download the Zoiko Rides app to book reliable rides, manage trips, track your driver, and enjoy a seamless ride experience from your mobile device today.",
};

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