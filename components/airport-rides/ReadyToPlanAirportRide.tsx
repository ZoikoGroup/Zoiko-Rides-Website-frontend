"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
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
    y: 20,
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
    <section className="w-full bg-transparent px-5 py-10 font-['Space_Grotesk'] border-t border-white/10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="relative mx-auto min-h-[260px] sm:h-[280px] w-full max-w-[1070px] overflow-hidden rounded-[20px] bg-[#0f1424] p-6 sm:p-0">
        {/* BACKGROUND IMAGE (Desktop) */}
        <img
          src="/images/airport-rides/bg.png"
          alt=""
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-60 sm:opacity-100"
        />

        {/* CONTENT */}
        <div className="relative z-10 flex h-full flex-col items-start sm:items-center justify-center text-left sm:text-center sm:px-5">
          {/* HEADING */}
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
            className="text-2xl sm:text-4xl font-bold leading-tight sm:leading-10 text-white"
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
            className="mt-2 max-w-[700px] text-xs sm:text-base font-normal leading-5 sm:leading-6 text-blue-200/80 sm:text-gray-300 font-['Inter']"
          >
            Check what&apos;s supported for your airport, then continue straight
            into a quote or booking.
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
            className="flex flex-col sm:flex-row items-center justify-start sm:justify-center gap-3 sm:gap-4 pt-5 w-full sm:w-auto"
          >
            <Link
              href="/get-a-ride"
              className="w-full sm:w-auto flex items-center justify-center rounded-[999px] bg-white sm:bg-blue-600 px-6 py-3.5 text-sm sm:text-base font-bold text-zinc-900 sm:text-white transition-all duration-300 hover:bg-stone-100 sm:hover:bg-blue-700 hover:shadow-[0_8px_20px_rgba(37,99,235,0.35)] active:translate-y-0"
            >
              <span className="text-center">Continue to booking</span>
            </Link>

            <Link
              href="/ride-options"
              className="w-full sm:w-auto flex items-center justify-center rounded-[999px] px-6 py-3.5 text-sm sm:text-base font-bold text-white outline outline-1 outline-offset-[-1px] outline-white/30 sm:outline-white/50 transition-all duration-300 hover:bg-white/10 hover:outline-white hover:shadow-[0_8px_20px_rgba(255,255,255,0.12)] active:translate-y-0"
            >
              <span className="text-center">View ride options</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}