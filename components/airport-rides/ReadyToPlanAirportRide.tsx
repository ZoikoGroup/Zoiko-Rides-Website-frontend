"use client";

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
    <section className="w-full bg-transparent px-5 py-10 font-['Space_Grotesk'] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      {/* IMAGE BOX */}
      <div className="relative mx-auto h-[280px] w-full max-w-[1070px] overflow-hidden rounded-[18px]">
        {/* BACKGROUND IMAGE ONLY */}
        <img
          src="/images/airport-rides/bg.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* CONTENT */}
        <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
          {/* HEADING */}
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
            className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-white sm:text-4xl"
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
            className="mt-2 max-w-[700px] font-['Space_Grotesk'] text-base font-normal leading-6 text-gray-300"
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
            className="flex items-center justify-center gap-4 pt-5"
          >
            {/* CONTINUE TO BOOKING */}
            <button
              type="button"
              className="flex items-center justify-center rounded-[999px] bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-bold text-white outline outline-1 outline-offset-[-1px] outline-black/0 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-[0_8px_20px_rgba(37,99,235,0.35)] active:translate-y-0"
            >
              <span className="text-center">
                Continue to booking
              </span>
            </button>

            {/* VIEW RIDE OPTIONS */}
            <button
              type="button"
              className="flex items-center justify-center rounded-[999px] px-6 py-3.5 font-['Inter'] text-base font-bold text-white outline outline-1 outline-offset-[-1px] outline-white/50 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:outline-white hover:shadow-[0_8px_20px_rgba(255,255,255,0.12)] active:translate-y-0"
            >
              <span className="text-center">
                View ride options
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}