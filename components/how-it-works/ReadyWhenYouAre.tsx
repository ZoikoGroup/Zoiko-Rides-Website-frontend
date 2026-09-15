"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ReadyWhenYouAre() {
  return (
    <section className="w-full bg-transparent px-5 py-10 font-['Space_Grotesk'] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="relative mx-auto flex min-h-[300px] w-full max-w-[1070px] overflow-hidden rounded-[18px]">
        {/* Background Image */}
        <img
          src="/images/how-it-works/bg1.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Content */}
        <div className="relative z-10 flex w-full flex-col items-center justify-center px-5 py-12 text-center sm:px-8 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex w-full flex-col items-center"
          >
            {/* Heading */}
            <h2 className="text-center text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[46px]">
              Ready when you are
            </h2>

            {/* Description */}
            <p className="mt-2 max-w-[700px] text-center text-sm font-normal leading-6 text-gray-300 sm:text-base">
              Request a ride now, or set one up ahead of time — the choice is
              yours.
            </p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex w-full max-w-[590px] flex-wrap content-start items-start justify-center gap-3.5 pt-4"
            >
              {/* Get a ride */}
              <Link
                href="/get-a-ride"
                className="w-32 rounded-[999px] bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold leading-6 text-white outline outline-1 outline-offset-[-1px] outline-black/0 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg sm:text-base"
              >
                Get a ride
              </Link>

              {/* Schedule a ride */}
              <Link
                href="/schedule-a-ride"
                className="w-56 rounded-[999px] px-6 py-3.5 text-center text-sm font-semibold leading-6 text-white outline outline-1 outline-offset-[-1px] outline-white/50 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:outline-white sm:text-base"
              >
                Schedule a ride
              </Link>
            </motion.div>

            {/* Download App */}
            <Link
              href="#download-app"
              className="mt-5 text-sm font-normal leading-5 tracking-tight text-slate-300 transition-colors duration-300 hover:text-white"
            >
              Download the app
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}