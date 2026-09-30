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

export default function DriverX() {
  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center gap-10 lg:flex-row lg:gap-20">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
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
          <div className="group relative aspect-[540/500] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/start-driving/driverx.png"
              alt="Continue in DriverX"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="flex w-full flex-col items-center gap-8 lg:flex-1"
        >
          {/* Heading and Description */}
          <motion.div
            variants={itemVariants}
            className="flex w-full flex-col items-center gap-4 text-center"
          >
            <h2 className="w-full text-3xl font-bold leading-10 text-[#0B2341] sm:text-4xl">
              Continue in DriverX
            </h2>

            <p className="max-w-[540px] text-base font-normal leading-7 text-[#667085]">
              Download the DriverX app to manage your driving, track earnings,
              and stay connected with support.
            </p>
          </motion.div>

          {/* QR Code */}
          <motion.div
            variants={itemVariants}
            whileHover={{
              scale: 1.04,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="flex h-36 w-36 items-center justify-center rounded-3xl bg-white shadow-[0px_20px_50px_-22px_rgba(18,19,28,0.08)]"
          >
            <div className="relative h-28 w-28 overflow-hidden rounded-lg">
              <Image
                src="/images/start-driving/driverx-qr.png"
                alt="DriverX QR code"
                fill
                sizes="112px"
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex w-full flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="https://www.driverxmobile.com/"
              className="inline-flex items-center justify-center rounded-2xl bg-[#245DFF] px-8 py-4 text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_16px_30px_0px_rgba(36,93,255,0.22)]"
            >
              Continue in DriverX
            </Link>

            <Link
              href="/download-app"
              className="inline-flex items-center justify-center rounded-2xl border-2 border-[#245DFF] bg-white px-8 py-4 text-base font-bold text-[#245DFF] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F7F8FA]"
            >
              Download App
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}