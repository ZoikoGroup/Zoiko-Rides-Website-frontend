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
  title: "Contact Us | Zoiko Rides",
  description:
    "Find the right way to get help with Zoiko Rides. Connect with specialist support, submit a message, or browse answers.",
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
