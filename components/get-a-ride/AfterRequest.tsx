"use client";

import { motion, type Variants } from "framer-motion";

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

const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.08,
      ease: "easeOut",
    },
  }),
};

const steps = [
  {
    status: "Done",
    statusClass: "bg-green-100 text-emerald-600",
    title: "Searching",
    description: "We look for eligible, available drivers.",
    barClass: "bg-emerald-600",
  },
  {
    status: "Now",
    statusClass: "bg-emerald-50 text-blue-600",
    title: "Assignment in progress",
    description: "Matching your trip to a driver.",
    barClass: "bg-blue-600",
  },
  {
    status: "Next",
    statusClass: "bg-gray-200 text-zinc-500",
    title: "Driver assigned",
    description: "Vehicle & ETA appear here.",
    barClass: "bg-stone-300",
  },
  {
    status: "Next",
    statusClass: "bg-gray-200 text-zinc-500",
    title: "Trip underway",
    description: "Reassignment can still occur if needed.",
    barClass: "bg-stone-300",
  },
];

export default function AfterRequest() {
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
            AFTER YOU REQUEST
          </p>

          <h2 className="mt-3 max-w-[560px] font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            What happens next
          </h2>

          <p className="mt-3 max-w-[620px] font-['Inter'] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
            Here&apos;s the shape of what follows — driver and vehicle details
            only appear once a real assignment is made.
          </p>
        </motion.div>

        {/* STEPS */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              custom={index}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className="group relative min-h-[150px] overflow-hidden rounded-2xl bg-white px-5 py-5 outline outline-1 outline-stone-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* TOP STATUS BAR */}
              <div
                className={`absolute left-0 right-0 top-0 h-[3px] ${step.barClass}`}
              />

              {/* STATUS */}
              <div
                className={`inline-flex rounded-full px-3.5 py-1.5 font-['Space_Grotesk'] text-xs font-bold leading-4 tracking-tight ${step.statusClass}`}
              >
                {step.status}
              </div>

              {/* TITLE */}
              <h3 className="pt-2 font-['Space_Grotesk'] text-sm font-bold leading-5 text-zinc-900">
                {step.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="pt-1.5 font-['Space_Grotesk'] text-xs font-normal leading-5 text-zinc-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}