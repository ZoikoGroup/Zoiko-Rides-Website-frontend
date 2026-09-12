"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ReadyToStartDriving() {
  return (
    <section className="relative w-full overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      {/* Background Image */}
      <img
        src="/images/start-driving/bg.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1070px] flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex w-full flex-col items-center"
        >
          {/* Heading */}
          <h2 className="max-w-[850px] font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Ready to start driving with Zoiko?
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-[720px] font-['Inter'] text-sm font-normal leading-6 text-white/85 sm:text-base sm:leading-7">
            Join thousands of drivers earning flexible income. Complete your
            application in minutes and start accepting trips today.
          </p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="mt-7 flex w-full flex-wrap items-center justify-center gap-4"
          >
            {/* Start Driving */}
            <Link
              href="/start-driving"
              className="rounded-full bg-[#245DFF] px-8 py-4 font-['Inter'] text-sm font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d4ed8] hover:shadow-lg sm:text-base"
            >
              Start Driving
            </Link>

            {/* Driver Sign In */}
            <Link
              href="/driver-sign-in"
              className="rounded-full bg-white px-8 py-4 font-['Inter'] text-sm font-bold text-[#245DFF] outline outline-1 outline-[#245DFF] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 sm:text-base"
            >
              Driver Sign In
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}