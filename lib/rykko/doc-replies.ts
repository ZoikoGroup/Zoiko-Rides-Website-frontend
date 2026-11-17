/**
 * Approved customer-facing replies from the Rykko design documents (Docs 01, 02, 03, 04, 08),
 * copied word for word. Only replies that hold without a live trip or account are included:
 * anything with a server placeholder ("[server time]", "Case [server reference]") needs the
 * Doc 05 APIs and is left out.
 *
 * They join the search index as `doc` passages, so the source search can quote them and the AI
 * layer can cite them. Status: DRAFT, pending the same Product / Legal / Safety approval as Doc 02.
 * Each `question` is how a visitor would ask it; `answer` is the document's exact wording.
 */
import type { DocKernel } from "./doc-kernels";

export const DOC_REPLIES: DocKernel[] = [
  {
    id: "R01",
    control: "Policy",
    section: "Doc 02 §04.3 Price answer decision tree",
    question: "How much will my ride cost?",
    answer:
      "Prices depend on the trip and the options available in your area. Open the ride request screen to check availability and any current quote.",
  },
  {
    id: "R02",
    control: "Policy",
    section: "Doc 01 Fallback copy",
    question: "Can you tell me the live fare for my trip?",
    answer: "I can explain how fares work, but a live fare is not available here right now.",
  },
  {
    id: "R03",
    control: "Escalate",
    section: "Doc 01 Fallback copy",
    question: "Can you give me a refund now?",
    answer:
      "I can help you submit a request. Refund eligibility and timing must be confirmed by the support team or payment system.",
  },
  {
    id: "R04",
    control: "Escalate",
    section: "Doc 04 Payment concern microcopy",
    question: "Can you confirm or issue my refund?",
    answer: "I can help report a fare or payment concern. I cannot confirm or issue a refund.",
  },
  {
    id: "R05",
    control: "Escalate",
    section: "Doc 08 Fare review",
    question: "How do I request a fare review or dispute my fare?",
    answer: "I can help you submit a fare review. The support team will assess it under the policy for your trip.",
  },
  {
    id: "R06",
    control: "Verified",
    section: "Doc 08 Unknown charge",
    question: "I don't recognize a charge on my card",
    answer:
      "I can show any confirmed trip charge and separate pending authorizations. If you do not recognize a charge, I can help you report it.",
  },
  {
    id: "R07",
    control: "Escalate",
    section: "Doc 08 Suspected card fraud",
    question: "Someone used my card without permission: card fraud or a stolen card",
    answer:
      "Please contact your card issuer promptly. I can also guide you to secure your Zoiko Rides account and report the charge.",
  },
  {
    id: "R08",
    control: "Verified",
    section: "Doc 08 Authorization holds",
    question: "Is this charge a temporary hold or a completed payment?",
    answer:
      "This may be a temporary authorization hold rather than a completed payment. I can check the status of your trip-related transaction securely.",
  },
  {
    id: "R09",
    control: "Verified",
    section: "Doc 03 Payment microcopy",
    question: "Why is there a pending authorization on my card?",
    answer: "This may be a temporary authorization, not a settled charge. Check your verified payment history.",
  },
  {
    id: "R10",
    control: "Verified",
    section: "Doc 08 Refund status",
    question: "When will my refund show in my bank account?",
    answer: "I can show the latest processor-confirmed status. Your bank may take additional time to display the credit.",
  },
  {
    id: "R11",
    control: "Policy",
    section: "Doc 03 Quote microcopy",
    question: "What do I do when my quote expired?",
    answer: "This quote expired. Review a new quote before requesting a ride.",
  },
  {
    id: "R12",
    control: "Verified",
    section: "Doc 04 Account boundary",
    question: "Can you see my trips and support requests?",
    answer: "Sign in securely to see your trips and support requests. I cannot view them here.",
  },
  {
    id: "R13",
    control: "Verified",
    section: "Doc 01 Account boundary",
    question: "Can you help with my last trip or a specific trip?",
    answer: "To help with a specific trip, continue securely in your Zoiko Rides account.",
  },
  {
    id: "R14",
    control: "Safety",
    section: "Doc 04 Emergency boundary",
    question: "Did the chatbot contact emergency services or call the police for me?",
    answer: "We have not contacted emergency services for you. If you or someone else is in immediate danger, contact local emergency services now.",
  },
  {
    id: "R15",
    control: "Escalate",
    section: "Doc 04 Unverified answer",
    question: "What if Rykko cannot verify an answer?",
    answer: "I cannot verify that answer from our approved help information. Would you like to contact support?",
  },
];
