import { FaqAccordion, type FaqItem } from "@/components/shared/FaqAccordion";

const faqs: FaqItem[] = [
  {
    question: "What do I need to start driving?",
    answer:
      "It depends on your market, but typically identity, a valid license, any required verification or background checks, training, and insurance or an operator relationship. You'll see your market's specifics before you apply.",
  },
  {
    question: "Do I need my own vehicle?",
    answer:
      "Not always. If you don't have an eligible vehicle, a fleet or transport partner in your market may be able to assign one.",
  },
  {
    question: "How are my earnings calculated?",
    answer:
      "Trip earnings come from the Driver Earnings Engine. Once signed in, you can see a breakdown for each trip — we don't publish estimates or \"average income\" claims on this page.",
  },
  {
    question: "How do I get paid?",
    answer:
      "Earnings are posted to your account after each completed trip, and payout status reflects the current settlement state. Payout methods and timing depend on your market.",
  },
  {
    question: "What happens if a document expires?",
    answer:
      "We'll tell you which document needs attention and what to upload. Your readiness may be paused until the updated document is confirmed.",
  },
  {
    question: "What if my account is restricted?",
    answer:
      "You'll be told exactly what the restriction is and why, and where one applies you'll have an approved path to request a review or appeal.",
  },
  {
    question: "How do I become a fleet or transport partner?",
    answer:
      "Fleet owners, transport operators and integration partners can apply through the transport partner page to operate with Zoiko Rides at scale.",
  },
  {
    question: "Is driving available where I am?",
    answer:
      "Driving isn't open everywhere yet. Check current market availability on the locations page before you start an application.",
  },
];

export default function DriveFAQ() {
  return <FaqAccordion title="Driving, answered" items={faqs} />;
}
