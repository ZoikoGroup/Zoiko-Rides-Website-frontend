"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ReadyToStartDriving() {
  return (
    <section className="w-full bg-transparent px-5 py-10 font-['Space_Grotesk'] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="relative mx-auto flex min-h-[320px] w-full max-w-[1070px] overflow-hidden rounded-[18px]">
        {/* Background Image */}
        <img
          src="/images/start-driving/bg.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Content */}
        <div className="relative z-10 flex w-full flex-col items-center justify-center px-5 py-12 sm:px-8 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex w-full flex-col items-center"
          >
            {/* Heading */}
            <div className="self-stretch text-center">
              <h2 className="text-3xl font-bold leading-[51px] text-white sm:text-4xl">
                Ready to start driving with Zoiko?
              </h2>
            </div>

            {/* Description */}
            <p className="mt-2 text-center font-['Inter'] text-base font-normal leading-7 text-white/85">
              Join thousands of drivers earning flexible income. Complete your
              application in
              <br className="hidden sm:block" />
              minutes and start accepting trips today.
            </p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex w-full flex-wrap justify-center gap-4 pt-6"
            >
              {/* Start Driving */}
              <Link
                href="/start-driving"
                className="rounded-2xl bg-[#245DFF] px-8 pt-4 pb-5 font-['Arial'] text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d4ed8] hover:shadow-lg"
              >
                <div className="text-center">Start Driving</div>
              </Link>

              {/* Driver Sign In */}
              <Link
                href="/driver-sign-in"
                className="rounded-2xl bg-white px-8 py-4 font-['Arial'] text-base font-bold text-[#245DFF] outline outline-2 outline-offset-[-2px] outline-[#245DFF] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
              >
                <div className="text-center">Driver Sign In</div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}