"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { CircleAlert } from "lucide-react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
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

const cards = [
  {
    title: "Outside our current area",
    description:
      "Check where Zoiko operates and what's coming next.",
    link: "View Locations →",
    href: "/locations",
  },
  {
    title: "No ride available right now",
    description:
      "Retry shortly, edit your trip, or plan ahead instead.",
    link: "Schedule a ride →",
    href: "/schedule-ride",
  },
  {
    title: "Availability check is slow",
    description:
      "We'll say so plainly rather than show stale results.",
    link: "Retry check →",
    href: "#get-a-ride",
  },
  {
    title: "Prefer the app?",
    description:
      "Continue on mobile any time — the web path stays open too.",
    link: "Download the app →",
    href: "/download-app",
  },
];

export default function YoureNeverStuck() {
  return (
    <section className="w-full bg-white py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3.5 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-36">

        {/* Label */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full"
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            IF SOMETHING&apos;S NOT AVAILABLE
          </p>
        </motion.div>

        {/* Heading */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full max-w-[560px]"
        >
          <h2 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10">
            You&apos;re never stuck
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-1.5 grid w-full grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={itemVariants}
              whileHover={{
                y: -4,
                boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
              }}
              transition={{ duration: 0.25 }}
              className="flex min-h-[128px] w-full items-start gap-4 rounded-2xl border border-stone-200 p-5"
            >
              {/* Circle ! Icon */}
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-orange-100">
                <CircleAlert
                  className="size-4"
                  strokeWidth={1.8}
                  color="#A16207"
                />
              </div>

              {/* Content */}
              <div className="flex min-w-0 flex-1 flex-col items-start">
                <h3 className="text-base font-bold leading-6 text-zinc-900">
                  {card.title}
                </h3>

                <p className="mt-0.5 max-w-[420px] text-xs font-normal leading-5 text-zinc-600">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="mt-2 text-xs font-semibold leading-5 text-blue-600 transition-colors hover:text-blue-800"
                >
                  {card.link}
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}