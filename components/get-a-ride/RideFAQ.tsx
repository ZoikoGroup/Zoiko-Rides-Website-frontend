"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How do I get a ride right now?",
    answer:
      "Enter your pickup and destination, check live availability, review the current quote, and confirm your ride.",
  },
  {
    question: "How is live availability checked?",
    answer:
      "Zoiko checks current availability for your requested trip before showing you the available ride options.",
  },
  {
    question: "When do I see the current price?",
    answer:
      "You see the current quote after your trip details and availability have been checked.",
  },
  {
    question: "What ride options are available?",
    answer:
      "Available ride options depend on your location, trip requirements, vehicle availability, and accessibility needs.",
  },
  {
    question: "Can I schedule instead of requesting now?",
    answer:
      "Yes. If a scheduled ride is available for your trip, you can plan it ahead instead of requesting immediately.",
  },
  {
    question: "How do airport rides differ?",
    answer:
      "Airport rides may include additional pickup details and location-specific instructions depending on the airport.",
  },
  {
    question: "Can I add accessibility needs?",
    answer:
      "Yes. You can provide accessibility requirements so the available ride options can better match your needs.",
  },
  {
    question: "Do I need the app to request a ride?",
    answer:
      "No. You can use the web experience to request a ride. The app provides another convenient way to continue on mobile.",
  },
  {
    question: "What's the difference between a quote and a booking?",
    answer:
      "A quote is the current price for your trip. A booking is created only after you review the details and confirm the ride.",
  },
  {
    question: "What if no ride is available?",
    answer:
      "You can retry shortly, edit your trip, schedule a ride for later, or check whether service is available in another area.",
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
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export default function RideFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-3.5 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-36">

        {/* Label */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full text-center"
        >
          <p className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            QUESTIONS
          </p>
        </motion.div>

        {/* Heading */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full text-center"
        >
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10">
            Getting a ride, answered
          </h2>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-1 w-full pb-6 pt-2 sm:pt-4 lg:pb-10"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                variants={itemVariants}
                className="border-b border-stone-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-['Inter'] text-sm font-bold leading-7 text-zinc-900 sm:text-base">
                    {faq.question}
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex shrink-0 items-center justify-center text-blue-600"
                  >
                    <Plus className="size-5" strokeWidth={1.8} />
                  </motion.span>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.25,
                    ease: "easeInOut",
                  }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-5 pr-8 font-['Inter'] text-sm leading-6 text-zinc-600">
                    {faq.answer}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}