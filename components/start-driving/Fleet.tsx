"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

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

export default function Fleet() {
  return (
    <section className="w-full bg-bg px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center gap-10 lg:flex-row lg:gap-14">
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
            Drive for a Fleet?
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-4 pb-2 text-base font-normal leading-7 text-[#667085]"
          >
            If you represent a fleet or manage multiple drivers, we offer
            special partnership programs with tailored support, premium
            analytics, and enhanced earnings opportunities.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-4"
          >
            <Link
              href="/fleets-and-transport-partners"
              className="inline-flex items-center justify-center rounded-2xl bg-[#245DFF] px-8 py-4 text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_16px_30px_0px_rgba(36,93,255,0.22)]"
            >
              Explore Fleet Partners
            </Link>
          </motion.div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="w-full lg:flex-1"
        >
          <div className="group relative aspect-[550/300] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/start-driving/fleet.png"
              alt="Drive for a fleet"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}