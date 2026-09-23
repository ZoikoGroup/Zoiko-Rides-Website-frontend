import { FaqAccordion, type FaqItem } from "@/components/shared/FaqAccordion";

const faqs: FaqItem[] = [
  {
    question: "How do I request a ride right now?",
    answer:
      "Enter your pickup and destination, choose Now, review the available options and your quote, then confirm. You don't need to sign in to start.",
  },
  {
    question: "Can I schedule a ride ahead of time?",
    answer:
      "Where your market supports it, choose Schedule and pick a time. Scheduling availability is confirmed during the request — it isn't offered everywhere.",
  },
  {
    question: "How is my price determined?",
    answer:
      "Your price comes from a current, signed quote for your specific trip. Currency and formatting follow your market, and a quote can expire — you'll be able to refresh it.",
  },
  {
    question: "Can I add accessibility requirements?",
    answer:
      "Yes. Set assistance needs per booking or save them to your profile. They're matched against real vehicle and driver capability.",
  },
  {
    question: "What happens if my driver is reassigned?",
    answer:
      "Reassignment can happen. If it does, you're told plainly and see the new driver, vehicle and ETA as soon as they're assigned.",
  },
  {
    question: "What if I have a safety emergency during a trip?",
    answer:
      "Use the SOS controls inside the active-trip experience. They're the priority path for urgent safety and are kept separate from general Help.",
  },
  {
    question: "Is Zoiko Rides available where I am?",
    answer:
      "Availability varies by market. Enter your pickup location and we'll show what's actually available for your trip.",
  },
];

export default function RideFAQ() {
  return <FaqAccordion title="Ride, answered" items={faqs} />;
}
