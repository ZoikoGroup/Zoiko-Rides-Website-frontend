"use client";

import { motion, type Variants } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Enter your trip",
    description:
      "Add your pickup and destination — manually or with your current location.",
  },
  {
    number: "2",
    title: "See what's available",
    description:
      "Compare eligible ride types with a current, live quote for this trip.",
  },
  {
    number: "3",
    title: "Review & confirm",
    description:
      "Check trip, assistance and payment details, then confirm your ride.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function HowItWorks() {
  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            HOW THIS WORKS
          </p>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.55,
            delay: 0.05,
            ease: "easeOut",
          }}
          className="mt-3.5 max-w-[560px]"
        >
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            Three steps to a ride
          </h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={cardVariants}
              whileHover={{
                y: -5,
                transition: {
                  duration: 0.2,
                  ease: "easeOut",
                },
              }}
              className="group relative rounded-[20px] border border-stone-200 p-6 transition-shadow duration-200 hover:shadow-lg sm:p-7"
            >
              {/* Step Number */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600">
                <span className="text-base font-bold leading-6 text-white">
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <div className="pt-2.5">
                <h3 className="text-lg font-bold leading-7 text-zinc-900">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-0 text-sm font-normal leading-5 text-zinc-600">
                {step.description}
              </p>

              {/* Arrow */}
              {index < steps.length - 1 && (
                <div className="absolute right-[-13px] top-[45px] z-10 hidden h-5 w-5 items-center justify-center lg:flex">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 5L12 10L7 15"
                      stroke="#D4D4D4"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}