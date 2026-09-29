"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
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

const buttonReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: 0.15,
      ease: "easeOut",
    },
  },
};

export default function ReadyToPlanAirportRide() {
  return (
    <section className="relative w-full overflow-hidden border-t border-white/10 font-['Space_Grotesk']">

      {/* FULL-WIDTH BACKGROUND IMAGE */}
      <img
        src="/images/airport-rides/bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-[260px] w-full items-center justify-center px-5 py-10 sm:min-h-[280px] sm:px-8 sm:py-12 lg:min-h-[300px] lg:px-10 lg:py-14">
        <div className="flex w-full max-w-[1100px] flex-col items-center justify-center text-center">

          {/* HEADING */}
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
            className="text-2xl font-bold leading-tight text-white sm:text-4xl sm:leading-10"
          >
            Ready to plan your airport ride?
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              delay: 0.1,
            }}
            className="mt-2 max-w-[700px] font-['Inter'] text-xs font-normal leading-5 text-white sm:mt-3 sm:text-base sm:leading-6"
          >
            Check what&apos;s supported for your airport, then continue
            straight into a quote or booking.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={buttonReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
            className="mt-5 flex w-full flex-col items-center justify-center gap-3 sm:mt-6 sm:w-auto sm:flex-row sm:gap-4"
          >
            {/* Continue to Booking */}
            <Link
              href="/get-a-ride"
              className="flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-[0_8px_20px_rgba(37,99,235,0.35)] active:scale-[0.98] sm:w-auto sm:px-6 sm:py-3.5 sm:text-base"
            >
              Continue to booking
            </Link>

            {/* View Ride Options */}
            <Link
              href="/ride-options"
              className="flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-bold text-white outline outline-1 outline-offset-[-1px] outline-white/50 transition-all duration-300 hover:bg-white/10 hover:outline-white sm:w-auto sm:px-6 sm:py-3.5 sm:text-base"
            >
              View ride options
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}