"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";

const faqs = [
  {
    question: "How do I become a Zoiko driver?",
    answer:
      "The process is straightforward: check availability in your area, create an account, verify your identity, submit required documents, add your vehicle, and you're ready to drive. Most drivers are approved within 24-48 hours.",
  },
  {
    question: "What documents are required?",
    answer:
      "You'll typically need a valid government-issued ID, a valid driver's licence, vehicle registration and any other documents required by local regulations.",
  },
  {
    question: "What vehicles are eligible?",
    answer:
      "Eligible vehicles generally include registered cars, motorcycles, scooters and auto-rickshaws that meet the applicable vehicle, safety, insurance and regulatory requirements in your market.",
  },
  {
    question: "How do payouts work?",
    answer:
      "Your earnings are calculated from completed trips and applicable incentives. Eligible earnings are paid to your registered bank account according to the payout schedule available in your market.",
  },
  {
    question: "Can I drive part-time?",
    answer:
      "Yes. You can choose when you want to drive based on your availability. There are no mandatory shifts, so you can drive part-time or more frequently depending on your schedule.",
  },
  {
    question: "How does verification work?",
    answer:
      "Verification involves securely checking your identity and submitted documents. You may also need to complete additional driver or vehicle checks depending on your market.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "After submitting your application, the required information and documents are reviewed. Once you meet the applicable requirements and your application is approved, you can continue with the remaining onboarding steps.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can contact Zoiko support through the available support channels in the DriverX app. The support team can help with onboarding, account, trip and driver-related questions.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto w-full max-w-[900px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="flex justify-center"
        >
          <h2 className="text-center text-3xl font-bold leading-10 text-[#0B2341] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="mt-10 flex flex-col gap-3"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                variants={itemVariants}
                className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left transition-colors duration-200 hover:bg-[#F8F9FA]"
                >
                  <span className="text-base font-semibold leading-6 text-[#0B2341]">
                    {faq.question}
                  </span>

                  <motion.span
                    animate={{
                      rotate: isOpen ? 180 : 0,
                    }}
                    transition={{
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                    className="flex h-8 w-5 shrink-0 items-center justify-center text-2xl font-medium leading-8 text-[#245DFF]"
                  >
                    {isOpen ? "−" : "+"}
                  </motion.span>
                </button>

                {/* Answer */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5">
                    <p className="text-sm font-normal leading-6 text-[#667085]">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}