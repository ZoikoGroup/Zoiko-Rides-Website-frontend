"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  PhoneCall,
  CircleAlert,
} from "lucide-react";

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

const safetyFeatures = [
  {
    icon: ShieldCheck,
    title: "Driver identity verification",
    description: "Verified before drivers can accept trips.",
  },
  {
    icon: Clock3,
    title: "Live trip sharing",
    description: "Share your status with someone you trust.",
  },
  {
    icon: PhoneCall,
    title: "Masked contact",
    description: "Calls and messages stay in-app.",
  },
  {
    icon: CircleAlert,
    title: "In-app support",
    description: "Reach non-emergency help, any time.",
  },
];

export default function Safety() {
  return (
    <section className="relative w-full overflow-hidden py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/images/get-a-ride/safety.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="relative mx-auto w-full max-w-[1760px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-36">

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
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-400">
            SAFETY
          </p>

          <h2 className="mt-3 max-w-[560px] text-3xl font-bold leading-10 text-white sm:text-4xl">
            Built into every trip
          </h2>
        </motion.div>

        {/* SAFETY CARDS */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {safetyFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                custom={index}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                className="group rounded-2xl bg-gray-900/90 p-5 outline outline-1 outline-gray-800 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800 hover:shadow-xl"
              >
                {/* ICON */}
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-blue-400/20 transition-transform duration-300 group-hover:scale-110">
                  <Icon
                    size={16}
                    strokeWidth={1.65}
                    className="text-blue-400"
                  />
                </div>

                {/* TITLE */}
                <h3 className="pt-2 text-sm font-bold leading-5 text-white">
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-1 text-xs font-normal leading-5 text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* EMERGENCY BANNER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-5 flex flex-col gap-5 rounded-[20px] border border-yellow-500/30 bg-gradient-to-r from-orange-950/95 to-zinc-900/95 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          {/* TEXT */}
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-bold leading-6 text-white">
              Emergency during a trip?
            </h3>

            <p className="text-xs font-normal leading-5 text-orange-300">
              A dedicated SOS path lives on every active trip — separate from
              general Help.
            </p>
          </div>

          {/* BUTTON */}
          <Link
            href="/help-center"
            className="w-fit shrink-0 rounded-full bg-yellow-500 px-6 py-3.5 text-sm font-bold text-orange-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 hover:shadow-lg sm:text-base"
          >
            Emergency help
          </Link>
        </motion.div>
      </div>
    </section>
  );
}