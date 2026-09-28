"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const tags = [
  "Flexible schedule",
  "Choose your hours",
  "Drive when available in your market",
];

const contentVariants: Variants = {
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
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Schedule() {
  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center gap-10 lg:flex-row lg:gap-14">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="w-full lg:flex-1"
        >
          <div className="group relative aspect-[550/400] w-full overflow-hidden rounded-[20px]">
            <Image
              src="/images/start-driving/drive-schedule.png"
              alt="Drive on your schedule"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="w-full lg:flex-1"
        >
          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold leading-10 text-[#0B2341] sm:text-4xl"
          >
            Drive on Your Schedule
          </motion.h2>

          {/* Tags */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex flex-wrap gap-2"
          >
            {tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{
                  y: -2,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="rounded-[20px] border border-[#245DFF] bg-[#F7F8FA] px-4 py-2.5 text-xs font-medium leading-5 text-[#245DFF]"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-4 text-base font-normal leading-7 text-[#667085]"
          >
            You&apos;re in full control of when you work. Log in and off
            whenever you want, work as much or as little as suits your
            lifestyle. No shifts, no mandatory hours.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-6"
          >
            <Link
              href="/drive-application"
              className="inline-flex items-center justify-center rounded-2xl bg-[#245DFF] px-8 py-4 text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_16px_30px_0px_rgba(36,93,255,0.22)]"
            >
              Start Driving Now
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}