"use client";

import { motion, type Variants } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Check Your Area",
    description: "Verify Zoiko availability",
  },
  {
    number: "2",
    title: "Create Account",
    description: "Sign up with your details",
  },
  {
    number: "3",
    title: "Verify Identity",
    description: "Complete identity check",
  },
  {
    number: "4",
    title: "Submit Documents",
    description: "Upload required files",
  },
  {
    number: "5",
    title: "Add Vehicle",
    description: "Register your vehicle",
  },
  {
    number: "6",
    title: "Ready to Drive",
    description: "Start earning immediately",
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

const stepVariants: Variants = {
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

export default function Start() {
  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto w-full max-w-[1168px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          <h2 className="text-3xl font-bold leading-10 text-[#0B2341] sm:text-4xl">
            How to Start Driving
          </h2>
        </motion.div>

        {/* Desktop Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="relative mt-12 hidden lg:grid lg:grid-cols-6 lg:gap-3"
        >
          {/* Connecting Line */}
          <div className="absolute left-[8.33%] right-[8.33%] top-7 h-0.5 bg-[#245DFF]" />

          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={stepVariants}
              className="relative z-10 flex w-full flex-col items-center gap-2"
            >
              {/* Number */}
              <motion.div
                whileHover={{
                  scale: 1.08,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#245DFF] shadow-[0_0_0_2px_#245DFF]"
              >
                <span className="text-center text-lg font-bold leading-7 text-white">
                  {step.number}
                </span>
              </motion.div>

              {/* Title */}
              <div className="pt-2 text-center">
                <h3 className="text-sm font-semibold leading-5 text-[#0B2341]">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-center text-xs font-normal leading-4 text-[#667085]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile / Tablet Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="relative mt-10 flex flex-col gap-8 lg:hidden"
        >
          {/* Vertical Connecting Line */}
          <div className="absolute bottom-7 left-7 top-7 w-0.5 bg-[#245DFF]" />

          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={stepVariants}
              className="relative z-10 flex items-start gap-5"
            >
              {/* Number */}
              <motion.div
                whileHover={{
                  scale: 1.08,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#245DFF] shadow-[0_0_0_2px_#245DFF]"
              >
                <span className="text-lg font-bold leading-7 text-white">
                  {step.number}
                </span>
              </motion.div>

              {/* Content */}
              <div className="pt-1">
                <h3 className="text-sm font-semibold leading-5 text-[#0B2341]">
                  {step.title}
                </h3>

                <p className="mt-1 text-xs font-normal leading-4 text-[#667085]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}