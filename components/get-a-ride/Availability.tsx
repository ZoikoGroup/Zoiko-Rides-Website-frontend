"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const statusCards = [
  {
    label: "Limited",
    labelClass: "bg-orange-100 text-yellow-700",
    title: "Some products only",
    description:
      "Not every ride type is eligible for every trip or time.",
  },
  {
    label: "Unsupported area",
    labelClass: "bg-gray-200 text-zinc-500",
    title: "Outside current coverage",
    description:
      "We'll point you to Locations instead of a dead end.",
  },
  {
    label: "No current supply",
    labelClass: "bg-gray-200 text-zinc-500",
    title: "Nothing available right now",
    description:
      "You can retry, edit your trip, or try scheduling ahead.",
  },
  {
    label: "Degraded",
    labelClass: "bg-gray-800 text-neutral-300",
    title: "Checking is slower",
    description:
      "Availability may take longer to confirm than usual.",
  },
];

const cardVariants: Variants = {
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

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function Availability() {
  return (
    <section className="w-full bg-stone-100 px-5 py-12 font-['Space_Grotesk'] sm:px-8 md:px-12 lg:px-20 xl:px-36 xl:py-16">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-4">

        {/* Main Availability Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="flex flex-col gap-6 rounded-[20px] border border-stone-200 bg-white px-5 py-6 sm:px-7 sm:py-7 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* Left Content */}
          <div className="flex min-w-0 items-start gap-4">

            {/* Tick Icon */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12.5L9.5 17L19 7"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Text Content */}
            <div className="min-w-0">

              {/* Heading + Status */}
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-bold leading-6 text-zinc-900">
                  Ride availability is checked live
                </h3>

                {/* Ready Badge */}
                <div className="flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />

                  <span className="text-xs font-bold leading-4 tracking-tight text-emerald-600">
                    Ready to check
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-1 max-w-[480px] text-sm font-normal leading-5 text-zinc-600">
                Once you enter a pickup and destination, we&apos;ll confirm
                what&apos;s actually available — ride types, current price and
                pickup timing — for that exact trip.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">

            {/* Edit Trip */}
            <Link
              href="#get-a-ride"
              className="w-full rounded-full border border-zinc-900 px-6 py-3.5 text-center text-base font-semibold text-zinc-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white sm:w-auto"
            >
              Edit trip
            </Link>

            {/* Check Availability */}
            <Link
              href="#get-a-ride"
              className="w-full rounded-full bg-blue-600 px-6 py-3.5 text-center text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:w-auto"
            >
              Check ride availability
            </Link>
          </div>
        </motion.div>

        {/* Status Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {statusCards.map((card) => (
            <motion.div
              key={card.label}
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: {
                  duration: 0.2,
                  ease: "easeOut",
                },
              }}
              className="rounded-[10px] border border-stone-200 p-3.5 transition-shadow duration-200 hover:shadow-md"
            >
              {/* Badge */}
              <div
                className={`inline-flex rounded-full px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight ${card.labelClass}`}
              >
                {card.label}
              </div>

              {/* Title */}
              <h4 className="pt-2 text-sm font-bold leading-5 text-zinc-900">
                {card.title}
              </h4>

              {/* Description */}
              <p className="mt-0.5 text-xs font-normal leading-5 text-zinc-600">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}