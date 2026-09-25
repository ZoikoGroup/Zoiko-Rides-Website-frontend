import { Metadata } from "next";
import {
  ContactHeroSection,
  FastHelpPathsSection,
  TellUsYourSituationSection,
  DirectContactChannelsSection,
  WriteUsMessageFormSection,
  CheckWhatWeShareSection,
  MessageReceivedStatusSection,
  ContactFaqSection,
  ContactFinalCtaSection,
} from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact Us for Help and Support | Zoiko Rides",
  description:
    "Need help from Zoiko Rides? Find support for rides, accounts, payments, lost items, driver questions, and more through specialist support paths.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <ContactHeroSection />
      <FastHelpPathsSection />
      <TellUsYourSituationSection />
      <DirectContactChannelsSection />
      <WriteUsMessageFormSection />
      <CheckWhatWeShareSection />
      <MessageReceivedStatusSection />
      <ContactFaqSection />
      <ContactFinalCtaSection />
    </main>
  );
}
