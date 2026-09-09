"use client";

import { motion, type Variants } from "framer-motion";
import { AlertCircle, ChevronRight } from "lucide-react";

const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const stepReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.97,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: index * 0.1,
      ease: "easeOut",
    },
  }),
};

const pricingSteps = [
  {
    number: "1",
    title: "Trip",
    description: "Pickup & destination set",
  },
  {
    number: "2",
    title: "Current quote",
    description: "Live price for this trip",
    active: true,
  },
  {
    number: "3",
    title: "Review",
    description: "Trip, payment & policy",
  },
  {
    number: "4",
    title: "Confirm",
    description: "Booking is made",
  },
];

export default function Pricing() {
  return (
    <section className="w-full bg-stone-100 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-36">

        {/* HEADER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          <p className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            PRICING
          </p>

          <h2 className="mt-3 max-w-[560px] font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            One current quote, start to finish
          </h2>

          <p className="mt-3 max-w-[620px] font-['Inter'] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
            Your exact price always comes from the current quote for your trip
            — not a static estimate.
          </p>
        </motion.div>

        {/* PRICING STEPS */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-center">
          {pricingSteps.map((step, index) => (
            <div
              key={step.number}
              className="contents"
            >
              <motion.div
                custom={index}
                variants={stepReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                className={`group flex min-h-[128px] flex-col items-center justify-start rounded-2xl bg-white p-5 text-center outline outline-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  step.active
                    ? "outline-blue-600 shadow-[0px_20px_40px_-28px_rgba(36,87,255,0.4)]"
                    : "outline-stone-200"
                }`}
              >
                {/* NUMBER */}
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50">
                  <span className="font-['Space_Grotesk'] text-xs font-bold leading-5 text-blue-600">
                    {step.number}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="pt-1.5 font-['Space_Grotesk'] text-sm font-bold leading-5 text-zinc-900">
                  {step.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-0.5 font-['Inter'] text-xs font-normal leading-4 text-zinc-600">
                  {step.description}
                </p>
              </motion.div>

              {/* ARROW */}
              {index < pricingSteps.length - 1 && (
                <motion.div
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  className="hidden items-center justify-center lg:flex"
                >
                  <ChevronRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-neutral-300"
                  />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* WARNING */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-3 flex items-start gap-2.5 rounded-[10px] bg-orange-100 px-4 py-3.5"
        >
          <AlertCircle
            size={16}
            strokeWidth={1.6}
            className="mt-0.5 shrink-0 text-yellow-800"
          />

          <p className="font-['Space_Grotesk'] text-xs font-normal leading-5 text-yellow-800">
            A quote can expire before you confirm — it&apos;s a current
            proposal, not a booking. Payment methods depend on your market.
          </p>
        </motion.div>
      </div>
    </section>
  );
}